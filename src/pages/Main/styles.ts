import styled from "@emotion/styled";
import colors from "../../styles/color";

export const MainContainer = styled.div`
  display: flex;
  width: 100%;
  height: 100vh;
  align-items: center;
  justify-content: center;
  background-color: ${colors.primary01};
`;
export const InnerContainer = styled.div`
  padding: 24px;
  background-color: ${colors.white};
  border: 1px solid ${colors.black};
  border-bottom-width: 10px;
  border-right-width: 8px;
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: 384px;
  border-radius: 20px;
  box-shadow: 20px;
  box-shadow: 20px black;
`;

export const ImageContainer = styled.div`
  height: 32px;
  border-radius: 50%;
  width: 32px;
`;
export const Image = styled.div`
  border-radius: 10px;
  overflow: hidden;
`;

export const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const Status = styled.div`
  padding: 4px 12px;
  font-weight: bold;
  font-size: 14px;
  border-radius: 4px;
  line-height: 150%;
  background-color: ${colors.primary01};
  width: fit-content;
  letter-spacing: 0;
  color: ${colors.black};
`;

export const PublishedDate = styled.p`
  font-size: 14px;
  line-height: 150%;
  font-weight: 500;
  color: ${colors.black};
  letter-spacing: 0;
`;

export const Heading = styled.p`
  font-weight: bold;
  font-size: 24px;
  color: ${colors.black};
  line-height: 150%;
  letter-spacing: 0;
`;

export const Description = styled.p`
  font-size: 16px;
  line-height: 150%;
  font-weight: 500;
  color: ${colors.secondary01};
`;

export const Footer = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
`;

export const Character = styled.img`
  width: 32px;
  object-fit: cover;
  height: 32px;
`;

export const CharacterName = styled.p`
  font-size: 14px;
  line-height: 150%;
  font-weight: 500;
  color: ${colors.black};
  letter-spacing: 0;
`;
