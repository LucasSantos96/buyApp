import { FlatList, Image, Text, TouchableOpacity, View } from "react-native";
import { styles } from "./styles";
import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { Filter } from "@/components/Filter";
import { FilterStatus } from "@/types/FilterStatus";
import { Item } from "@/components/Item";

const FILTER_STATUS: FilterStatus[] = [FilterStatus.DONE, FilterStatus.PENDING];
const ITENS = [
  { id: "1", status: FilterStatus.DONE, description: "Comprar arroz" },
  { id: "2", status: FilterStatus.PENDING, description: "Comprar ovos" },
  { id: "3", status: FilterStatus.PENDING, description: "Comprar banana" },
];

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
      <View style={styles.content}>
        <View style={styles.header}>
          {FILTER_STATUS.map((stattus) => (
            <Filter key={stattus} status={stattus} isActive />
          ))}
          <TouchableOpacity style={styles.clearButton} activeOpacity={0.8}>
            <Text style={styles.clearText}>Limpar</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={ITENS}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Item
              data={item}
              onRemove={() => console.log("remove")}
              onStatus={() => console.log("status")}
            />
          )}
          showsVerticalScrollIndicator={false}
          ItemSeparatorComponent={()=> <View style={styles.separator}/>}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={()=> <Text style={styles.empty}>Nenhum item adicionado.</Text>}
        />

      </View>
    </View>
  );
};
