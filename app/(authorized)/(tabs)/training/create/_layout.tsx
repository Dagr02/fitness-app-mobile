import { Stack } from "expo-router";

export default function CreateProgramLayout() {
    return (
        <Stack
            screenOptions={{
                headerStyle: { backgroundColor: '#25292e' },
                headerTintColor: '#fff',
            }}
        >
            <Stack.Screen name="index" options={{ headerShown: false }} />
            <Stack.Screen name="program-add-details" options={{ headerShown: false }} />
            <Stack.Screen name="edit-program" options={{ headerShown: false }} />
            <Stack.Screen name="select-exercises" options={{ title: 'Select Exercises' }} />
            <Stack.Screen name="configure-exercise" options={{ title: 'Configure Exercise' }} />
            <Stack.Screen name="create-exercise" options={{ title: 'Create Exercise' }} />
        </Stack>
    );
}