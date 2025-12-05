import React from "react";
import { View } from "react-native";

type BoxProps = {
  size?: number;
  width?: number;  // Add this new prop
  height?:number;
  color?: string;
  className?: string;
  children?: React.ReactNode;
};

const Box = ({ 
  size, 
  width,
  height,  // Add height prop
  color = "bg-blue-500", 
  className = "", 
  children 
}: BoxProps) => {
  return (
    <View
      className={`justify-center items-center ${color} ${className}`}
      style={{ 
        width: width ?? size,
        height: height ?? size ?? 60
      }}
    >
      {children}
    </View>
  );
};

export default Box;
