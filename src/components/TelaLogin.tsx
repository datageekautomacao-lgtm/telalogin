import { FormEvent, useState } from "react";
import { ArrowRight, Calendar, Eye, EyeOff, Loader2 } from "lucide-react";
import "./telalogin.css";

const HERO_IMAGE =
  "https://private-us-east-1.manuscdn.com/sessionFile/Z3gBVuvMc92GSXt546nYvz/sandbox/4MKvvs4OQ47ZIDANZcwVvJ-img-1_1771856758000_na1fn_aGVyby1sb2dpbg.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvWjNnQlZ1dk1jOTJHU1h0NTQ2bll2ei9zYW5kYm94LzRNS3Z2czRPUTQ3WklEQU5aY3dWdkotaW1nLTFfMTc3MTg1Njc1ODAwMF9uYTFmbl9hR1Z5Ynkxc2IyZHBpYi5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=iN0tTe1e2N~6SQuWVtR4N13beCdyBPBGRMRMxVik0~TGXSjDF7tC60u--nQWgQw9Iktk8IEqhvgkDADZBRF4sUbSRE8bS6A7PcvLHKFhonCp-Je~NNhotxiTK0rvHAb~zpUiEqaV76XbLxUxxBPpIfoGLqSnkpsB-OImEnQnWPU5ef6tSLcgR1zBVlGGMuih4V4oSPXS3X3eUBA96dn8YNJx0u6CPcGgTt1bqCWhd5ZOGqzWtrVydXuja3~h26AeEKDd9SWFuAPdcY1a6jmCpuTqqlvftabL~X3apFPs-PkEvmrCnkzfBPZupVYMY8w3W3wDQZbP9H8KjD-0lVdBkQ__";

export default function TelaLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!email || !password) {
      setMessage("Preencha todos os campos.");
      return;
    }

    setLoading(true);
    setMessage("");
    await new Promise((resolve) => setTimeout(resolve, 1100));
    setLoading(false);
    setMessage("Login simulado com sucesso.");
  };

  return (
    <div className="tela-login">
      <section
        className="tela-login__hero"
        style={{ backgroundImage: `url(${HERO_IMAGE})` }}
      >
        <div className="tela-login__hero-overlay" />
        <div className="tela-login__hero-content">
          <div className="tela-login__brand">
            <div className="tela-login__icon-box">
              <Calendar size={18} />
            </div>
            <span>AgendaPro</span>
          </div>

          <h1>Gestao de agendamentos para o seu negocio</h1>
          <p>
            Plataforma multi-tenant com IA integrada, Google Calendar e
            pagamentos automaticos via Asaas.
          </p>

          <div className="tela-login__stats">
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

      <section className="tela-login__panel">
        <div className="tela-login__panel-content">
          <div className="tela-login__brand tela-login__brand--mobile">
            <div className="tela-login__icon-box">
              <Calendar size={18} />
            </div>
            <span>AgendaPro</span>
          </div>

          <header className="tela-login__header">
            <h2>Entrar na plataforma</h2>
            <p>Acesse o painel da sua empresa</p>
          </header>

          <form className="tela-login__form" onSubmit={handleSubmit}>
            <label htmlFor="email">E-mail</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="seu@email.com.br"
            />

            <div className="tela-login__password-header">
              <label htmlFor="password">Senha</label>
              <button type="button" className="tela-login__link">
                Esqueceu a senha?
              </button>
            </div>

            <div className="tela-login__password-wrapper">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword((current) => !current)}
                className="tela-login__show-password"
                aria-label="mostrar ou ocultar senha"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>

            <button
              type="submit"
              className="tela-login__submit"
              disabled={loading}
            >
              {loading ? (
                <Loader2 size={16} className="tela-login__spin" />
              ) : (
                <>
                  Entrar <ArrowRight size={16} />
                </>
              )}
            </button>

            {message && <p className="tela-login__message">{message}</p>}
          </form>

          <footer className="tela-login__footer">
            <p>
              Nao tem uma conta?{" "}
              <button type="button" className="tela-login__link">
                Criar conta gratis
              </button>
            </p>
            <small>
              Ao entrar, voce concorda com os{" "}
              <button type="button" className="tela-login__terms">
                Termos de Uso
              </button>{" "}
              e{" "}
              <button type="button" className="tela-login__terms">
                Politica de Privacidade
              </button>
            </small>
          </footer>
        </div>
      </section>
    </div>
  );
}
