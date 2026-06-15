import { type FormEvent, useState } from "react";
import { useAuth } from "./AuthContext";
import "./AuthScreen.css";

export function AuthScreen() {
	const [mode, setMode] = useState<"login" | "register">("login");
	const [email, setEmail] = useState("");
	const [name, setName] = useState("");
	const [password, setPassword] = useState("");
	const [error, setError] = useState<string>();
	const [isSubmitting, setIsSubmitting] = useState(false);
	const { login, register } = useAuth();

	async function handleSubmit(event: FormEvent) {
		event.preventDefault();
		setError(undefined);
		setIsSubmitting(true);
		try {
			if (mode === "login") {
				await login(email, password);
			} else {
				await register(email, name, password);
			}
		} catch {
			setError(
				mode === "login"
					? "Email ou senha inválidos."
					: "Não foi possível criar a conta. O email já pode estar em uso.",
			);
		} finally {
			setIsSubmitting(false);
		}
	}

	return (
		<div className="auth-screen">
			<form className="auth-form" onSubmit={handleSubmit}>
				<h2>{mode === "login" ? "Entrar" : "Criar conta"}</h2>

				{mode === "register" && (
					<label className="auth-field">
						Nome
						<input
							type="text"
							value={name}
							onChange={(e) => setName(e.target.value)}
							required
						/>
					</label>
				)}

				<label className="auth-field">
					Email
					<input
						type="email"
						value={email}
						onChange={(e) => setEmail(e.target.value)}
						required
					/>
				</label>

				<label className="auth-field">
					Senha
					<input
						type="password"
						value={password}
						onChange={(e) => setPassword(e.target.value)}
						minLength={8}
						required
					/>
				</label>

				{error && <p className="auth-error">{error}</p>}

				<button className="button" type="submit" disabled={isSubmitting}>
					{mode === "login" ? "Entrar" : "Criar conta"}
				</button>

				<button
					type="button"
					className="auth-switch"
					onClick={() => {
						setError(undefined);
						setMode(mode === "login" ? "register" : "login");
					}}
				>
					{mode === "login"
						? "Não tem conta? Cadastre-se"
						: "Já tem conta? Entrar"}
				</button>
			</form>
		</div>
	);
}
