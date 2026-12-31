#version 300 es

precision highp float;

uniform vec2 u_resolution;
uniform float u_time;
uniform vec2 u_mouse;

out vec4 outColor;

void main()
{
    // Normalized pixel coordinates (from 0 to 1)
    vec2 uv = (gl_FragCoord.xy * 2. - u_resolution.xy) / u_resolution.y;

    float x = uv.x;
    float y = uv.y;

    float v = 0.;

    for (int i = 0; i < 10; i++)
    {
        float j = float(i);
        v += abs(j * 5. * cos(13. * (x + mod(x * y + x + u_time* 0.2, 0.2)) * (x * y - mod(x * x * y - y + u_time * 0.2, 0.5)) * j + u_time* 0.2) + j * 5. * sin(mod(20. * x * y * y * x  - x + u_time* 0.2 + 0.5 * u_time* 0.2, 1.)));
    }

    v /= 500. + 300. * cos(u_time);

    vec3 col = vec3(v, 1.- v, 0.5 - x * y);

    outColor = vec4(col, 1);
}