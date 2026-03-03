import { ComponentsHolder } from "@/features/common/components/components-holder";
import { Button } from "@/shared/shadcn/components/ui/button";

export const ButtonTypes = () => {
  return (
    <ComponentsHolder title="Button Types">
      <Button variant="default">Default</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="link">Link</Button>
    </ComponentsHolder>
  );
};
