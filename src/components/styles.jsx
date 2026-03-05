import styled from 'styled-components';

export const CardContainer = styled.div`
  background: ${(props) => props.theme.colors.card};
  border: 1px solid ${(props) => props.theme.colors.card === '#ffffff' ? '#ddd' : '#333'};
  border-radius: ${(props) => props.theme.borderRadius};
  padding: 20px;
  margin-bottom: 20px;
  box-shadow: ${(props) => props.theme.boxShadow};
  transition: transform 0.2s, box-shadow 0.2s, background 0.3s;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 12px rgba(0,0,0,0.15);
  }
`;

export const SearchInput = styled.input`
  padding: 10px;
  border: 2px solid ${(props) => props.theme.colors.primary};
  border-radius: ${(props) => props.theme.borderRadius};
  width: 100%;
  margin-bottom: 15px;
  transition: border-color 0.3s, background 0.3s;
  background: ${(props) => props.theme.colors.card};
  color: ${(props) => props.theme.colors.text};
  
  &:focus {
    border-color: ${(props) => props.theme.colors.success};
    outline: none;
  }
`;

export const ScrollButton = styled.button`
  position: fixed;
  bottom: 20px;
  right: 20px;
  background: ${(props) => props.theme.colors.primary};
  color: white;
  border: none;
  padding: 15px;
  border-radius: 50%;
  cursor: pointer;
  box-shadow: 0 4px 10px rgba(0,0,0,0.3);
  z-index: 1000;
  transition: transform 0.3s;
  
  &:hover {
    transform: scale(1.1);
  }
`;

export const PerformanceNote = styled.div`
  background: ${(props) => props.theme.colors.highlight};
  padding: 15px;
  border-left: 5px solid ${(props) => props.theme.colors.primary};
  margin-bottom: 20px;
  font-size: 0.9rem;
  border-radius: ${(props) => props.theme.borderRadius};
  color: ${(props) => props.theme.colors.text};
`;

export const HighlightText = styled.mark`
  background-color: ${(props) => props.theme.colors.highlight};
  color: ${(props) => props.theme.colors.primary};
  padding: 0 2px;
  border-radius: 4px;
  font-weight: 600;
`;
