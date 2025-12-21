import { Image, Text, View } from "react-native";
import { styles } from "./styles";
import { Button } from "@/components/Button";
import { Input } from "@/components/Input";

export const Home = () => {
  return (
    <View style={styles.container}>
      <Image style={styles.logo} source={require("@/assets/logo.png")} />
      <View style={styles.form}>
        <Input placeholder="Oque você precisa comprar?" autoFocus />
        <Button
          title="Adicionar"
          activeOpacity={0.5}
          onPress={() => console.log("Adicionar")}
        />
      </View>
      <View style={styles.content}></View>
    </View>
  );
};
