const vertexShaderSource = `#version 300 es
in vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}`;

class ShaderCanvas {
  constructor(canvas) {
    this.canvas = canvas;
    this.errorBox = canvas.parentElement.querySelector('.shader-error');
    this.gl = canvas.getContext('webgl2', {
      antialias: false,
      alpha: false,
      powerPreference: 'high-performance'
    });
    this.mouse = [0.5, 0.5];
    this.visible = true;
    this.startTime = performance.now();
    this.frame = this.frame.bind(this);

    if (!this.gl) {
      this.showError('WebGL2 is unavailable in this browser or device.');
      return;
    }

    this.attachInteraction();
    this.load(canvas.dataset.shader);
  }

  async load(url) {
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error(`Could not load ${url}: HTTP ${response.status}`);
      const fragmentSource = await response.text();
      this.program = this.createProgram(vertexShaderSource, fragmentSource);
      this.setupGeometry();
      this.uniforms = {
        time: this.gl.getUniformLocation(this.program, 'u_time'),
        resolution: this.gl.getUniformLocation(this.program, 'u_resolution'),
        mouse: this.gl.getUniformLocation(this.program, 'u_mouse')
      };
      requestAnimationFrame(this.frame);
    } catch (error) {
      this.showError(error instanceof Error ? error.message : String(error));
    }
  }

  createShader(type, source) {
    const shader = this.gl.createShader(type);
    this.gl.shaderSource(shader, source);
    this.gl.compileShader(shader);
    if (!this.gl.getShaderParameter(shader, this.gl.COMPILE_STATUS)) {
      const log = this.gl.getShaderInfoLog(shader);
      this.gl.deleteShader(shader);
      throw new Error(`Shader compilation failed:\n${log}`);
    }
    return shader;
  }

  createProgram(vertexSource, fragmentSource) {
    const vertex = this.createShader(this.gl.VERTEX_SHADER, vertexSource);
    const fragment = this.createShader(this.gl.FRAGMENT_SHADER, fragmentSource);
    const program = this.gl.createProgram();
    this.gl.attachShader(program, vertex);
    this.gl.attachShader(program, fragment);
    this.gl.linkProgram(program);
    this.gl.deleteShader(vertex);
    this.gl.deleteShader(fragment);

    if (!this.gl.getProgramParameter(program, this.gl.LINK_STATUS)) {
      const log = this.gl.getProgramInfoLog(program);
      this.gl.deleteProgram(program);
      throw new Error(`Shader program linking failed:\n${log}`);
    }
    return program;
  }

  setupGeometry() {
    const vertices = new Float32Array([-1, -1, 3, -1, -1, 3]);
    const buffer = this.gl.createBuffer();
    this.gl.bindBuffer(this.gl.ARRAY_BUFFER, buffer);
    this.gl.bufferData(this.gl.ARRAY_BUFFER, vertices, this.gl.STATIC_DRAW);

    const location = this.gl.getAttribLocation(this.program, 'a_position');
    this.gl.enableVertexAttribArray(location);
    this.gl.vertexAttribPointer(location, 2, this.gl.FLOAT, false, 0, 0);
  }

  attachInteraction() {
    const updatePointer = (event) => {
      const rect = this.canvas.getBoundingClientRect();
      this.mouse = [
        Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width)),
        Math.min(1, Math.max(0, 1 - (event.clientY - rect.top) / rect.height))
      ];
    };
    this.canvas.addEventListener('pointermove', updatePointer);

    const observer = new IntersectionObserver(([entry]) => {
      this.visible = entry.isIntersecting;
    }, { threshold: 0.02 });
    observer.observe(this.canvas);
  }

  resize() {
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.max(1, Math.round(this.canvas.clientWidth * scale));
    const height = Math.max(1, Math.round(this.canvas.clientHeight * scale));
    if (this.canvas.width !== width || this.canvas.height !== height) {
      this.canvas.width = width;
      this.canvas.height = height;
    }
    this.gl.viewport(0, 0, width, height);
  }

  frame(now) {
    if (this.visible) {
      this.resize();
      this.gl.useProgram(this.program);
      this.gl.uniform1f(this.uniforms.time, (now - this.startTime) / 1000);
      this.gl.uniform2f(this.uniforms.resolution, this.canvas.width, this.canvas.height);
      this.gl.uniform2f(this.uniforms.mouse, this.mouse[0], this.mouse[1]);
      this.gl.drawArrays(this.gl.TRIANGLES, 0, 3);
    }
    requestAnimationFrame(this.frame);
  }

  showError(message) {
    this.errorBox.hidden = false;
    this.errorBox.textContent = message;
  }
}

document.querySelectorAll('.shader-canvas').forEach((canvas) => new ShaderCanvas(canvas));
document.querySelector('#year').textContent = new Date().getFullYear();
