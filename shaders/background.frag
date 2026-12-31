#version 300 es

precision highp float;

uniform vec2 u_resolution;
uniform float u_time;
uniform vec2 u_mouse;

out vec4 outColor;

float sdSphere(vec3 p, float s)
{
    return length(p) - s;
}

float sdBox(vec3 p, vec3 b)
{
    vec3 q = abs(p) - b;
    return length(max(q, 0.0)) + min(max(q.x, max(q.y,q.z)), 0.0);
}

float smin(float x, float y, float k)
{
    float r = exp2(-x/k) + exp2(-y/k);
    return -k * log2(r); 
}

// Distance to the scene
float map (vec3 p)
{
    vec3 spherePos = vec3(sin(u_time) * 3., 0, 0);
    
    float sphere = sdSphere(p - spherePos, 1.);
    float box = sdBox(p + vec3(0, cos(u_time), 0), vec3(.75)); // cube SDF
    
    return smin(sphere, box, 0.3);
}

void main()
{
    // Normalized pixel coordinates (from 0 to 1)
    vec2 uv = (gl_FragCoord.xy * 2. - u_resolution.xy) / u_resolution.y;

    // Ray Initialization
    vec3 ro = vec3(-2, 0, -3); // ray origin
    vec3 rd = normalize(vec3(uv, 1)); // ray direction
    vec3 col = vec3(0);
    
    float t = 0.; // total distance travelled

    // Raymarching
    for (int i = 0; i < 80; i++)
    {
        vec3 p = ro + rd * t; // position along the ray

        float d = map(p); // current distance to scene 
        t+= d; // "march" the ray
        
        if (d < .001 || t > 100.) break;
    }

    col = vec3(1.-t * .2);

    // Output to screen
    outColor = vec4(col,1.0);
}