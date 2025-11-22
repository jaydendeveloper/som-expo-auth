import { authClient } from "@/lib/auth-client";
import { Text } from "react-native";

const Dashboard = () => {
	const { data: session } = authClient.useSession();

	console.log("Session data:", session);

	if (!session) {
		return <Text>Please log in to access the dashboard.</Text>;
	}

	return <Text>Welcome, {session.user.name}</Text>;
};

export default Dashboard;
