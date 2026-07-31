#version 300 es
precision highp float;

uniform float u_time;
uniform vec2 u_resolution;
uniform vec2 u_mouse;
out vec4 outColor;

const float PI = 3.141592653589793;

float wave(vec2 p, vec2 source, float phase, float frequency) {
  float r = length(p - source);
  return sin(frequency * r - 2.4 * u_time + phase) / (1.0 + 4.5 * r);
}

void main() {
  vec2 uv = (2.0 * gl_FragCoord.xy - u_resolution.xy) / min(u_resolution.x, u_resolution.y);
  vec2 pointer = vec2(
    (u_mouse.x * 2.0 - 1.0) * u_resolution.x / min(u_resolution.x, u_resolution.y),
    (u_mouse.y * 2.0 - 1.0) * u_resolution.y / min(u_resolution.x, u_resolution.y)
  );

  vec2 s1 = vec2(-0.62 + 0.10 * sin(0.5 * u_time), -0.18);
  vec2 s2 = vec2(0.55, 0.30 + 0.12 * cos(0.7 * u_time));
  vec2 s3 = mix(vec2(0.0, -0.55), pointer, 0.72);

  float field = 0.0;
  field += wave(uv, s1, 0.0, 19.0);
  field += wave(uv, s2, PI * 0.7, 21.0);
  field += 0.8 * wave(uv, s3, PI * 1.2, 17.0);

  float crest = 0.5 + 0.5 * sin(7.0 * field);
  float energy = smoothstep(0.0, 1.2, abs(field));

  vec3 deep = vec3(0.025, 0.075, 0.095);
  vec3 cyan = vec3(0.18, 0.86, 0.78);
  vec3 warm = vec3(1.0, 0.55, 0.22);
  vec3 color = mix(deep, cyan, crest * 0.82);
  color = mix(color, warm, energy * 0.36);

  float vignette = 1.0 - smoothstep(0.22, 1.55, length(uv));
  color *= 0.56 + 0.44 * vignette;
  outColor = vec4(pow(color, vec3(0.88)), 1.0);
}
