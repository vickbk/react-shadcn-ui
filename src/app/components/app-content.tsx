import { AllButtons } from "@/features/buttons/components/all-buttons";
import { CategoryHolder } from "@/features/common/components/category-holder";

export const AppContent = () => {
  return (
    <main className="flex-1 p-4">
      <h1 className="text-2xl font-bold">App Content with shadcn/ui</h1>
      <CategoryHolder title="Buttons">
        <AllButtons />
      </CategoryHolder>
    </main>
  );
};
