#version 300 es

precision highp float;

uniform vec2 u_resolution;
uniform float u_time;
uniform vec2 u_mouse;

out vec4 outColor;

void main() {
    vec2 uv =
        (2.0 * gl_FragCoord.xy - u_resolution.xy)
        / u_resolution.y;

    float t = u_time * 1.;

    float a = sin(uv.x * 4.0 + uv.y * 2.0 + t);
    float b = cos(uv.x * 2.0 - uv.y * 5.0 - t * 1.3);
    float c = sin(length(uv) * 7.0 - t * 2.0);

    float field = (a + b + c) / 3.0;

    vec3 darkGreen = vec3(0.01, 0.06, 0.35);
    vec3 brightGreen = vec3(0.2, 0.1, 0.81);

    float amount = smoothstep(-0.4, 0.8, field);
    vec3 color = mix(darkGreen, brightGreen, amount);

    outColor = vec4(color, 1.0);
}