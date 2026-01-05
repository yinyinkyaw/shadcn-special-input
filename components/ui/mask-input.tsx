import { Input } from "@/components/ui/input";
import { IMaskMixin } from "react-imask";

export const MaskInput = IMaskMixin<HTMLInputElement>(
  ({ inputRef, ...props }) => <Input ref={inputRef} {...props} />
);
