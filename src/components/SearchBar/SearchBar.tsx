import { useState } from 'react';
import React from 'react';
import { AppButton, FormSection } from './styles';

interface Props {
  onSearch: (artist: string) => void;
}

export const SearchBar = ({ onSearch }: Props) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();
    if (input.trim()) onSearch(input);
  };

  return (
    <FormSection onSubmit={handleSubmit}>
      <input 
        type="text" 
        value={input} 
        onChange={(e) => setInput(e.target.value)} 
        placeholder="Nombre del artista..."
      />
      <AppButton type="submit">Buscar</AppButton>
    </FormSection>
  );
};
