import ScreenWrapper from "@/components/ScreenWrapper";
import HomeScreen from "@/screens/HomeScreen/HomeScreen";
import { useFonts } from 'expo-font';



export default function Index() {
  const [fontsLoaded] = useFonts({
    Ransom: require('../../src/theme/Ransom.ttf'),
    Ransom2: require('../../src/theme/Ransom Blanco Zero.ttf'),
  });
  return (
    <ScreenWrapper>
      <HomeScreen/>
    </ScreenWrapper>
  );
}