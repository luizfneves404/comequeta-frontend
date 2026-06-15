import { Camera, CameraResultType } from "@capacitor/camera";
import { SplashScreen } from "@capacitor/splash-screen";
import { useEffect, useState } from "react";
import { useAuth } from "./auth/AuthContext";
import { AuthScreen } from "./auth/AuthScreen";
import { TitleBar } from "./components/TitleBar";
import "./App.css";

function App() {
	const [imageSrc, setImageSrc] = useState<string>();
	const { isAuthenticated, isLoading, user, logout } = useAuth();

	useEffect(() => {
		SplashScreen.hide();
	}, []);

	async function takePhoto() {
		try {
			const photo = await Camera.getPhoto({ resultType: CameraResultType.Uri });
			setImageSrc(photo.webPath);
		} catch (e) {
			console.warn("User cancelled", e);
		}
	}

	if (isLoading) {
		return (
			<div>
				<TitleBar>
					<h1>Comé que Tá</h1>
				</TitleBar>
			</div>
		);
	}

	if (!isAuthenticated) {
		return (
			<div>
				<TitleBar>
					<h1>Comé que Tá</h1>
				</TitleBar>
				<AuthScreen />
			</div>
		);
	}

	return (
		<div>
			<TitleBar>
				<h1>Comé que Tá</h1>
			</TitleBar>
			<main className="main">
				<p>
					Olá, <strong>{user?.name}</strong>! ({user?.email})
				</p>
				<p>
					<button className="button" onClick={logout}>
						Sair
					</button>
				</p>
				<h2>Tiny Demo</h2>
				<p>This demo shows how to call Capacitor plugins. Say cheese!</p>
				<p>
					<button className="button" onClick={takePhoto}>
						Take Photo
					</button>
				</p>
				<p>
					{imageSrc && (
						<img src={imageSrc} alt="" style={{ maxWidth: "100%" }} />
					)}
				</p>
			</main>
		</div>
	);
}

export default App;
