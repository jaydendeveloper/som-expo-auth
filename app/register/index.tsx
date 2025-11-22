import { authClient } from "@/lib/auth-client";
import React from "react";
import { Button, StyleSheet, Text, TextInput, View } from "react-native";

const Register = () => {
	const [registerData, setRegisterData] = React.useState({
		email: "",
		name: "",
		password: "",
		confirmPassword: "",
	});

	async function handleRegister() {
		// ADD VALIDATION CONTINUE ONLY AFTER SUCCESSFUL VALIDATION

		try {
			const response = await authClient.signUp.email({
				email: registerData.email,
				password: registerData.password,
				name: registerData.name,
				callbackURL: "/dashboard", // Redirect after successful registration
			});
			console.log(response.data); //registration success
		} catch (error: any) {
			console.error("Sign-up error:", error);
		}
	}

	async function handleSocialRegister(provider: string) {
		// ADD VALIDATION CONTINUE ONLY AFTER SUCCESSFUL VALIDATION

		try {
			const response = await authClient.signIn.social({
				provider,
				callbackURL: "/dashboard", // Redirect after successful registration
			});
			console.log(response.data); //social registration success
		} catch (error: any) {
			console.error("Social Sign-up error:", error);
		}
	}

	return (
		<View style={styles.container}>
			<Text style={styles.title}>Register</Text>
			<TextInput
				style={styles.input}
				placeholder="Name"
				onChangeText={(text) =>
					setRegisterData({ ...registerData, name: text })
				}
			/>
			<TextInput
				style={styles.input}
				placeholder="Email"
				keyboardType="email-address"
				autoCapitalize="none"
				onChangeText={(text) =>
					setRegisterData({ ...registerData, email: text })
				}
			/>
			<TextInput
				style={styles.input}
				placeholder="Password"
				secureTextEntry
				onChangeText={(text) =>
					setRegisterData({ ...registerData, password: text })
				}
			/>
			<TextInput
				style={styles.input}
				placeholder="Confirm Password"
				secureTextEntry
				onChangeText={(text) =>
					setRegisterData({ ...registerData, confirmPassword: text })
				}
			/>
			<Button title="Register" onPress={handleRegister} />
			<Button
				title="Google"
				onPress={() => {
					handleSocialRegister("google");
				}}
			/>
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
	button: {
		marginTop: 10,
	},
});

export default Register;
