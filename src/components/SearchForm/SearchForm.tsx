import { Input, Button } from "antd";

interface SearchFormProps {
  onSearch: (topic: string) => void;
}

function SearchForm({ onSearch }: SearchFormProps) {
  const handleSubmit = (formData: FormData) => {
    const topic = formData.get("topic") as string;

    if (topic.trim() !== "") {
      onSearch(topic);
    } // ця перевірка робиться щоб викликати метод у батька
  };

  return (
    <form action={handleSubmit}>
      <Input type="text" name="topic" />
      <Button htmlType="submit">Search</Button>
    </form>
  );
}

export default SearchForm;
