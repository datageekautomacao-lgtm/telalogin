<template>
  <div class="tela-login">
    <section class="hero" :style="{ backgroundImage: `url(${heroImage})` }">
      <div class="hero-overlay"></div>
      <div class="hero-content">
        <div class="brand">
          <div class="brand-icon">C</div>
          <span>{{ companyName }}</span>
        </div>

        <h1>Gestao de agendamentos para o seu negocio</h1>
        <p>
          Plataforma multi-tenant com IA integrada, Google Calendar e pagamentos automaticos via
          Asaas.
        </p>

        <div class="stats">
          <article>
            <strong>1.200+</strong>
            <span>Empresas ativas</span>
          </article>
          <article>
            <strong>48K+</strong>
            <span>Agendamentos/mes</span>
          </article>
          <article>
            <strong>99.9%</strong>
            <span>Uptime</span>
          </article>
        </div>
      </div>
    </section>

    <section class="panel">
      <div class="panel-content">
        <header>
          <h2>{{ title }}</h2>
          <p>{{ subtitle }}</p>
        </header>

        <form class="form" @submit.prevent="handleSubmit">
          <label for="email">E-mail</label>
          <input id="email" v-model="email" type="email" placeholder="seu@email.com.br" />

          <div class="password-row">
            <label for="password">Senha</label>
            <button type="button" class="link">Esqueceu a senha?</button>
          </div>

          <div class="password-wrapper">
            <input
              id="password"
              v-model="password"
              :type="showPassword ? 'text' : 'password'"
              placeholder="••••••••"
            />
            <button type="button" class="show-pass" @click="showPassword = !showPassword">
              {{ showPassword ? 'Ocultar' : 'Mostrar' }}
            </button>
          </div>

          <button class="submit" type="submit" :disabled="loading">
            {{ loading ? 'Entrando...' : 'Entrar' }}
          </button>

          <p v-if="message" class="message">{{ message }}</p>
        </form>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  props: {
    content: {
      type: Object,
      default: () => ({})
    }
  },
  data() {
    return {
      email: '',
      password: '',
      showPassword: false,
      loading: false,
      message: ''
    };
  },
  computed: {
    title() {
      return this.content?.title || 'Entrar na plataforma';
    },
    subtitle() {
      return this.content?.subtitle || 'Acesse o painel da sua empresa';
    },
    companyName() {
      return this.content?.companyName || 'AgendaPro';
    },
    heroImage() {
      return (
        this.content?.heroImage ||
        'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1600&q=80'
      );
    }
  },
  methods: {
    async handleSubmit() {
      if (!this.email || !this.password) {
        this.message = 'Preencha todos os campos.';
        return;
      }
      this.loading = true;
      this.message = '';
      await new Promise(resolve => setTimeout(resolve, 900));
      this.loading = false;
      this.message = 'Login simulado com sucesso.';
    }
  }
};
</script>

<style scoped>
.tela-login {
  min-height: 100vh;
  display: flex;
  background: oklch(0.12 0.015 270);
  color: oklch(0.92 0.005 260);
  font-family: Inter, Arial, sans-serif;
}
.hero {
  position: relative;
  flex: 1;
  display: none;
  align-items: flex-end;
  padding: 48px;
  background-size: cover;
  background-position: center;
}
.hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, oklch(0.12 0.015 270 / 0.75), oklch(0.12 0.015 270 / 0.45));
}
.hero-content {
  position: relative;
  z-index: 2;
  max-width: 520px;
}
.brand {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 24px;
}
.brand-icon {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  background: oklch(0.55 0.22 290);
  color: #fff;
  font-weight: 700;
}
.brand span {
  font-size: 28px;
  font-weight: 700;
  font-family: 'Space Grotesk', sans-serif;
}
h1 {
  margin: 0;
  font-size: clamp(30px, 3vw, 42px);
  font-family: 'Space Grotesk', sans-serif;
}
.hero-content p {
  color: oklch(0.86 0.01 260 / 0.75);
  line-height: 1.6;
}
.stats {
  margin-top: 28px;
  display: flex;
  gap: 28px;
}
.stats strong {
  display: block;
  color: oklch(0.78 0.18 290);
  font-size: 24px;
}
.stats span {
  color: oklch(0.9 0.01 260 / 0.55);
  font-size: 12px;
}
.panel {
  flex: 1;
  max-width: 480px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
}
.panel-content {
  width: 100%;
  border-radius: 18px;
  border: 1px solid oklch(0.28 0.02 270 / 0.5);
  background: oklch(0.14 0.02 270 / 0.62);
  backdrop-filter: blur(16px);
  box-shadow: 0 18px 50px oklch(0.02 0.01 250 / 0.45);
  padding: 34px 30px;
}
h2 {
  margin: 0;
  font-size: 34px;
  font-family: 'Space Grotesk', sans-serif;
}
header p {
  margin: 8px 0 0;
  color: oklch(0.6 0.015 270);
}
.form {
  margin-top: 22px;
  display: grid;
  gap: 10px;
}
label {
  color: oklch(0.75 0.01 260);
  font-size: 14px;
}
input {
  border: 1px solid oklch(0.28 0.02 270);
  background: oklch(0.18 0.02 270);
  color: oklch(0.92 0.005 260);
  min-height: 44px;
  border-radius: 10px;
  padding: 0 12px;
}
.password-row {
  margin-top: 4px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.password-wrapper {
  position: relative;
}
.password-wrapper input {
  width: 100%;
  padding-right: 85px;
}
.show-pass {
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
  background: transparent;
  border: 0;
  color: oklch(0.66 0.12 290);
  cursor: pointer;
}
.submit {
  margin-top: 8px;
  min-height: 44px;
  border: 0;
  border-radius: 10px;
  background: linear-gradient(135deg, oklch(0.55 0.22 290), oklch(0.58 0.24 302));
  color: #fff;
  font-weight: 700;
  cursor: pointer;
}
.submit:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}
.link {
  border: 0;
  background: transparent;
  color: oklch(0.7 0.18 290);
  cursor: pointer;
}
.message {
  margin: 4px 0 0;
  color: oklch(0.74 0.16 147);
  font-size: 13px;
}
@media (min-width: 1024px) {
  .hero {
    display: flex;
  }
}
</style>
