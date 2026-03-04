import { useMutation } from "@tanstack/react-query";

export function useCreateMessage() {
  return useMutation({
    mutationFn: async (data: any) => {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      console.log("Form submitted (Client-side only):", data);
      
      // Mock success response
      return { success: true, message: "Message simulated successfully" };
    },
  });
}
