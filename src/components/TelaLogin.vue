<script setup lang="ts">
import { computed, ref } from "vue";
import "./telalogin.css";

const heroImage =
  "https://private-us-east-1.manuscdn.com/sessionFile/Z3gBVuvMc92GSXt546nYvz/sandbox/4MKvvs4OQ47ZIDANZcwVvJ-img-1_1771856758000_na1fn_aGVyby1sb2dpbg.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvWjNnQlZ1dk1jOTJHU1h0NTQ2bll2ei9zYW5kYm94LzRNS3Z2czRPUTQ3WklEQU5aY3dWdkotaW1nLTFfMTc3MTg1Njc1ODAwMF9uYTFmbl9hR1Z5Ynkxc2IyZHBpYi5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=iN0tTe1e2N~6SQuWVtR4N13beCdyBPBGRMRMxVik0~TGXSjDF7tC60u--nQWgQw9Iktk8IEqhvgkDADZBRF4sUbSRE8bS6A7PcvLHKFhonCp-Je~NNhotxiTK0rvHAb~zpUiEqaV76XbLxUxxBPpIfoGLqSnkpsB-OImEnQnWPU5ef6tSLcgR1zBVlGGMuih4V4oSPXS3X3eUBA96dn8YNJx0u6CPcGgTt1bqCWhd5ZOGqzWtrVydXuja3~h26AeEKDd9SWFuAPdcY1a6jmCpuTqqlvftabL~X3apFPs-PkEvmrCnkzfBPZupVYMY8w3W3wDQZbP9H8KjD-0lVdBkQ__";

const email = ref("");
const password = ref("");
const showPassword = ref(false);
const loading = ref(false);
const message = ref("");

const passwordType = computed(() => (showPassword.value ? "text" : "password"));

const handleSubmit = async () => {
  if (!email.value || !password.value) {
    message.value = "Preencha todos os campos.";
    return;
  }
  message.value = "";
  loading.value = true;
  await new Promise((resolve) => setTimeout(resolve, 1100));
  loading.value = false;
  message.value = "Login simulado com sucesso.";
};
</script>

<template>
  <div class="tela-login">
    <section class="tela-login__hero" :style="{ backgroundImage: `url(${heroImage})` }">
      <div class="tela-login__hero-overlay"></div>
      <div class="tela-login__hero-content">
        <div class="tela-login__brand">
          <div class="tela-login__icon-box">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M8 2v2M16 2v2M3.5 9h17M6 4h12a2.5 2.5 0 0 1 2.5 2.5v12A2.5 2.5 0 0 1 18 21H6a2.5 2.5 0 0 1-2.5-2.5v-12A2.5 2.5 0 0 1 6 4z" />
            </svg>
          </div>
          <span>AgendaPro</span>
        </div>

        <h1>Gestao de agendamentos para o seu negocio</h1>
        <p>
          Plataforma multi-tenant com IA integrada, Google Calendar e pagamentos automaticos via
          Asaas.
        </p>

        <div class="tela-login__stats">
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

    <section class="tela-login__panel">
      <div class="tela-login__panel-content">
        <div class="tela-login__brand tela-login__brand--mobile">
          <div class="tela-login__icon-box">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M8 2v2M16 2v2M3.5 9h17M6 4h12a2.5 2.5 0 0 1 2.5 2.5v12A2.5 2.5 0 0 1 18 21H6a2.5 2.5 0 0 1-2.5-2.5v-12A2.5 2.5 0 0 1 6 4z" />
            </svg>
          </div>
          <span>AgendaPro</span>
        </div>

        <header class="tela-login__header">
          <h2>Entrar na plataforma</h2>
          <p>Acesse o painel da sua empresa</p>
        </header>

        <form class="tela-login__form" @submit.prevent="handleSubmit">
          <label for="email">E-mail</label>
          <input id="email" v-model="email" type="email" placeholder="seu@email.com.br" />

          <div class="tela-login__password-header">
            <label for="password">Senha</label>
            <button type="button" class="tela-login__link">Esqueceu a senha?</button>
          </div>

          <div class="tela-login__password-wrapper">
            <input id="password" v-model="password" :type="passwordType" placeholder="••••••••" />
            <button
              type="button"
              class="tela-login__show-password"
              @click="showPassword = !showPassword"
              aria-label="mostrar ou ocultar senha"
            >
              <svg v-if="showPassword" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 3l18 18M10.7 10.7a2 2 0 0 0 2.6 2.6M9.9 5.1A10.9 10.9 0 0 1 12 5c4.6 0 8.6 2.8 10 7a10.4 10.4 0 0 1-4.1 5.3M6.3 6.3C4.2 7.6 2.7 9.5 2 12c1.4 4.2 5.4 7 10 7a10 10 0 0 0 3.1-.5" />
              </svg>
              <svg v-else viewBox="0 0 24 24" aria-hidden="true">
                <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7zM12 9.2a2.8 2.8 0 1 0 0 5.6 2.8 2.8 0 0 0 0-5.6z" />
              </svg>
            </button>
          </div>

          <button type="submit" class="tela-login__submit" :disabled="loading">
            <span v-if="loading" class="tela-login__spinner"></span>
            <template v-else>
              Entrar
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </template>
          </button>

          <p v-if="message" class="tela-login__message">{{ message }}</p>
        </form>

        <footer class="tela-login__footer">
          <p>
            Nao tem uma conta?
            <button type="button" class="tela-login__link">Criar conta gratis</button>
          </p>
          <small>
            Ao entrar, voce concorda com os
            <button type="button" class="tela-login__terms">Termos de Uso</button>
            e
            <button type="button" class="tela-login__terms">Politica de Privacidade</button>
          </small>
        </footer>
      </div>
    </section>
  </div>
</template>
