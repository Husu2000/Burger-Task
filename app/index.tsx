import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { Pressable, Text, View, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  const router = useRouter();

  const handleStart = () => {
    router.replace("/(tabs)");
  };

  return (
    <View className="flex-1 bg-[#1E1E20]">
      <SafeAreaView className="flex-1 items-center">
        {/* Burger Image Container */}
        <View style={styles.imageContainer}>
          <Image
            source={require("../assets/images/burger.png")}
            style={styles.burgerImage}
            contentFit="contain"
          />
          {/* Burger Bite Text Overlay */}
          <View style={styles.textOverlay}>
            <Text style={styles.burgerText}>Burger <Text style={styles.biteText}>Bite</Text></Text>
          </View>
        </View>

        {/* Tagline */}
        <View className="px-10 mt-10">
          <Text className="text-white text-center text-xl font-medium leading-relaxed">
            Join us and start your{"\n"}journey to burger{"\n"}perfection.
          </Text>
        </View>

        {/* Buttons Container */}
        <View className="w-full px-8 mt-12 gap-y-4">
          <Pressable
            onPress={handleStart}
            className="w-full bg-[#B22222] py-4 rounded-full items-center justify-center shadow-lg active:opacity-80"
          >
            <Text className="text-white text-lg font-bold">Log in</Text>
          </Pressable>

          <Pressable
            onPress={handleStart}
            className="w-full bg-[#E68A00] py-4 rounded-full items-center justify-center shadow-lg active:opacity-80"
          >
            <Text className="text-white text-lg font-bold">Sign Up</Text>
          </Pressable>
        </View>

        {/* Footer */}
        <View className="mt-6">
          <Text className="text-gray-400 text-sm">
            New here? Create an account to get started!
          </Text>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  imageContainer: {
    marginTop: 10,
    width: 700 ,
    height: 423.6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  burgerImage: {
    width: '100%',
    height: '100%',
  },
  textOverlay: {
    position: 'absolute',
    width: '150%', // Make it wider than the image to prevent wrapping
    alignItems: 'center',
    justifyContent: 'center',
  },
  burgerText: {
    fontSize: 50,
    fontWeight: '900',
    color: '#FF8A00',
    textAlign: 'center',
    letterSpacing: -1,
    // Add shadow to make it pop like in the screenshot
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: -1, height: 1 },
    textShadowRadius: 10
  },
  biteText: {
    color: '#FFFFFF',
  }
});