import { authClient } from "@/lib/auth-client";
import React from "react";
import { Button, StyleSheet, Text, TextInput, View } from "react-native";

const Login = () => {
	const [loginDetails, setLoginDetails] = React.useState({
		email: "",
		password: "",
	});
	const { email, password } = loginDetails;
	const handleLogin = async () => {
		try {
			const response = await authClient.signIn.email({
				email,
				password,
			});
			console.log(response.data); //login success
		} catch (error: any) {
			console.error("Sign-in error:", error);
			return {
				success: false,
				message: error.body?.message || "An error occurred during sign-in.",
			};
		}
	};

	return (
		<View style={styles.container}>
			<Text style={styles.title}>Login</Text>
			<TextInput
				style={styles.input}
				placeholder="Email"
				keyboardType="email-address"
				autoCapitalize="none"
				value={email}
				onChangeText={(text) =>
					setLoginDetails({ ...loginDetails, email: text })
				}
			/>
			<TextInput
				style={styles.input}
				placeholder="Password"
				secureTextEntry
				onChangeText={(text) =>
					setLoginDetails({ ...loginDetails, password: text })
				}
			/>
			<Button title="Login" onPress={handleLogin} />
		</View>
	);
};

const styles = StyleSheet.create({
	container: {
		flex: 1,
		justifyContent: "center",
		padding: 20,
	},
	title: {
		fontSize: 24,
		fontWeight: "bold",
		textAlign: "center",
		marginBottom: 20,
	},
	input: {
		height: 40,
		borderColor: "gray",
		borderWidth: 1,
		marginBottom: 10,
		paddingHorizontal: 10,
	},
});

export default Login;
