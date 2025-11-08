import { View,Text,TextInput,TouchableOpacity,Image,StyleSheet,} from "react-native";
import React, { useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {widthPercentageToDP as wp,heightPercentageToDP as hp,} from "react-native-responsive-screen";

export default function RecipesFormScreen({ route, navigation }) {
  const { recipeToEdit, recipeIndex, onrecipeEdited } = route.params || {};
  const [title, setTitle] = useState(recipeToEdit ? recipeToEdit.title : "");
  const [image, setImage] = useState(recipeToEdit ? recipeToEdit.image : "");
  const [description, setDescription] = useState(
    recipeToEdit ? recipeToEdit.description : ""
  );
  const [ingredientsText, setIngredientsText] = useState(
    recipeToEdit
      ? Array.isArray(recipeToEdit.ingredients)
        ? recipeToEdit.ingredients.join("\n")
        : recipeToEdit.ingredients || ""
      : ""
  );
  const [instructions, setInstructions] = useState(
    recipeToEdit ? recipeToEdit.instructions || "" : ""
  );

  const saverecipe = async () => {
    try {
      const ingredients = ingredientsText
        ? ingredientsText
            .split(/\n|,/)
            .map((s) => s.trim())
            .filter(Boolean)
        : [];
      const newrecipe = {
        idFood: recipeToEdit?.idFood || String(Date.now()),
        title,
        image,
        description,
        ingredients,
        instructions,
      };

      const existing = await AsyncStorage.getItem("customrecipes");
      let recipes = existing ? JSON.parse(existing) : [];

      if (recipeToEdit && typeof recipeIndex === "number") {
        recipes[recipeIndex] = newrecipe;
      } else {
        recipes.push(newrecipe);
      }

      await AsyncStorage.setItem("customrecipes", JSON.stringify(recipes));

      if (typeof onrecipeEdited === "function") {
        onrecipeEdited(newrecipe);
      }

      navigation.goBack();
    } catch (err) {
      console.error("Failed to save recipe", err);
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Title"
        value={title}
        onChangeText={setTitle}
        style={styles.input}
      />
      <TextInput
        placeholder="Image URL"
        value={image}
        onChangeText={setImage}
        style={styles.input}
      />
      {image ? (
        <Image source={{ uri: image }} style={styles.image} />
      ) : (
        <Text style={styles.imagePlaceholder}>Upload Image URL</Text>
      )}
      <Text style={styles.label}>Ingredients (one per line atau dipisah koma)</Text>
      <TextInput
        placeholder="Gula 1 cangkir\nTelur 2 butir"
        value={ingredientsText}
        onChangeText={setIngredientsText}
        multiline={true}
        numberOfLines={6}
        style={[styles.input, { height: hp(18), textAlignVertical: "top" }]}
      />
      <TextInput
        placeholder="Description"
        value={description}
        onChangeText={setDescription}
        multiline={true}
        numberOfLines={4}
        style={[styles.input, { height: hp(20), textAlignVertical: "top" }]}
      />
      <Text style={styles.label}>Step-by-step Instructions</Text>
      <TextInput
        placeholder="Tulis langkah memasak"
        value={instructions}
        onChangeText={setInstructions}
        multiline={true}
        numberOfLines={6}
        style={[styles.input, { height: hp(22), textAlignVertical: "top" }]}
      />
      <TouchableOpacity onPress={saverecipe} style={styles.saveButton}>
        <Text style={styles.saveButtonText}>Save recipe</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: wp(4),
  },
  input: {
    marginTop: hp(4),
    borderWidth: 1,
    borderColor: "#ddd",
    padding: wp(.5),
    marginVertical: hp(1),
  },
  image: {
    width: 300,
    height:200,
    margin: wp(2),
  },
  imagePlaceholder: {
    height: hp(20),
    justifyContent: "center",
    alignItems: "center",
    marginVertical: hp(1),
    borderWidth: 1,
    borderColor: "#ddd",
    textAlign: "center",
    padding: wp(2),
  },
  label: {
    marginTop: hp(2),
    color: "#6B7280",
    fontSize: hp(1.8),
  },
  saveButton: {
    backgroundColor: "#4F75FF",
    padding: wp(.5),
    alignItems: "center",
    borderRadius: 5,
    marginTop: hp(2),
  },
  saveButtonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});
