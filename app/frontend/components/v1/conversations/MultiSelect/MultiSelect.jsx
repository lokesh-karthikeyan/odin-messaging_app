import Select from "react-select";

const MultiSelect = ({ label, name, options, value, setData }) => {
  const handleChange = (selected) => {
    setData(name, selected.map((s) => s.value));
  };

  return (
    <div>
      <label>{label}</label>
      <Select
        isMulti
        name={name}
        options={options}
        value={options.filter((opt) => value.includes(opt.value))}
        onChange={handleChange}
        classNamePrefix="multiSelect"
      />
    </div>
  );
};

export default MultiSelect;
