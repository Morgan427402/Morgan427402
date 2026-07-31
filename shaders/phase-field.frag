#version 300 es
precision highp float;

uniform float u_time;
uniform vec2 u_resolution;
uniform vec2 u_mouse;
out vec4 outColor;

mat2 rotate2d(float angle) {
  float c = cos(angle);
  float s = sin(angle);
  return mat2(c, -s, s, c);
}

float layeredField(vec2 p) {
  float t = u_time * 0.22;
  float a = sin(3.2 * p.x + 1.8 * sin(p.y * 2.1 - t));
  float b = sin(3.6 * p.y - 1.5 * cos(p.x * 2.4 + 1.3 * t));
  vec2 q = rotate2d(0.48 + 0.16 * sin(t)) * p;
  float c = sin(2.7 * q.x + 3.1 * q.y + 0.9 * sin(t));
  return (a + b + c) / 3.0;
}

void main() {
  vec2 p = (2.0 * gl_FragCoord.xy - u_resolution.xy) / min(u_resolution.x, u_resolution.y);
  vec2 m = u_mouse * 2.0 - 1.0;
  p += 0.12 * vec2(m.x, m.y) * exp(-0.7 * dot(p, p));

  float f = layeredField(p);
  float domain = smoothstep(-0.08, 0.08, f);
  float boundary = 1.0 - smoothstep(0.0, 0.065, abs(f));

  vec3 phaseA = vec3(0.10, 0.07, 0.21);
  vec3 phaseB = vec3(0.93, 0.72, 0.27);
  vec3 edge = vec3(0.44, 0.93, 0.88);
  vec3 color = mix(phaseA, phaseB, domain);
  color = mix(color, edge, boundary * 0.78);

  float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  color += (grain - 0.5) * 0.025;
  outColor = vec4(color, 1.0);
}
