import { Camera, CameraResultType } from "@capacitor/camera";
import { SplashScreen } from "@capacitor/splash-screen";
import { useEffect, useState } from "react";
import { TitleBar } from "./components/TitleBar";
import "./App.css";

function App() {
	const [imageSrc, setImageSrc] = useState<string>();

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

	return (
		<div>
			<TitleBar>
				<h1>Capacitor</h1>
			</TitleBar>
			<main className="main">
				<p>
					Capacitor makes it easy to build powerful apps for the app stores,
					mobile web (Progressive Web Apps), and desktop, all with a single code
					base.
				</p>
				<h2>Getting Started</h2>
				<p>
					You'll probably need a UI framework to build a full-featured app.
					Might we recommend{" "}
					<a target="_blank" href="http://ionicframework.com/" rel="noreferrer">
						Ionic
					</a>
					?
				</p>
				<p>
					Visit <a href="https://capacitorjs.com">capacitorjs.com</a> for
					information on using native features, building plugins, and more.
				</p>
				<a
					href="https://capacitorjs.com"
					target="_blank"
					className="button"
					rel="noreferrer"
				>
					Read more
				</a>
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
