import React from "react";
import { Alert, AlertIcon, AlertDescription } from "@chakra-ui/react";

interface IErrorMessage {
  message: string;
}

const ErrorMessage: React.FC<IErrorMessage> = ({ message }) => {
  return (
    <Alert status="error" borderRadius="16px">
      <AlertIcon />
      <AlertDescription fontSize="sm">{message}</AlertDescription>
    </Alert>
  );
};

export default ErrorMessage;
