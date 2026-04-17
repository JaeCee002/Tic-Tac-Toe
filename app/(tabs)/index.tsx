import { Pressable, StyleSheet, Text, View } from "react-native";
import { useState, useEffect } from "react";

type SquareProps = {
  value : string;
  onPress : () => void;
}
  function Square({value, onPress}: SquareProps){
  return <Pressable onPress={onPress}>
          <Text style={myStyles.box}>
            {value}
          </Text>
         </Pressable>
}

export default function Board(){
  const [squares, setSquares] = useState<string[]>(Array(9).fill(""));


  const handleClick = (index : number) => {
  const numX : string = "X";
  const numY : string = "Y";
  const next = [...squares];
  next[index] = "X" 
  setSquares(next);

  
}

  return(
    <>
  <View style={{flex: 1, flexDirection: "column", alignContent: "center", justifyContent: "center", backgroundColor: "#fff"}}>
    <View style={myStyles.container}>
      <Square value={squares[0]} onPress={() => handleClick(0)}/>
      <Square value={squares[1]} onPress={() => handleClick(1)}/>
      <Square value={squares[2]} onPress={() => handleClick(2)}/>
    </View>
    <View style={myStyles.container}>
      <Square value={squares[3]} onPress={() => handleClick(3)}/>
      <Square value={squares[4]} onPress={() => handleClick(4)}/>
      <Square value={squares[5]} onPress={() => handleClick(5)}/>
    </View>
    <View style={myStyles.container}>
      <Square value={squares[6]} onPress={() => handleClick(6)}/>
      <Square value={squares[7]} onPress={() => handleClick(7)}/>
      <Square value={squares[8]} onPress={() => handleClick(8)}/>
    </View>
  </View>
    

    </>
  );
}
const myStyles = StyleSheet.create({
      container: {
        justifyContent: "center",
        flexDirection: "row",
        
      },
      box: {
        width: 119,
        height: 119,
        borderColor: "#333",
        borderWidth: 1,
        borderStyle: "solid",


      }
    })