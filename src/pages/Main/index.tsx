import {
  Character,
  CharacterName,
  Description,
  Footer,
  Heading,
  Image,
  ImageContainer,
  InnerContainer,
  MainContainer,
  PublishedDate,
  Status,
  TextContainer,
} from "./styles";

import BlogImage from "../../assets/icons/illustration-article.svg";
import character from "../../assets/images/image-avatar.webp";

const Main = () => {
  return (
    <MainContainer>
      <InnerContainer>
        <Image>
          <BlogImage />
        </Image>
        <TextContainer>
          <Status>Learning</Status>
          <PublishedDate>Published 21 Dec 2023</PublishedDate>
          <Heading>HTML & CSS foundations</Heading>
          <Description>
            These languages are the backbone of every website defining
            structure, content, and presentation
          </Description>
        </TextContainer>
        <Footer>
          <ImageContainer>
            <Character src={character} />
          </ImageContainer>
          <CharacterName>Greg Hooper</CharacterName>
        </Footer>
      </InnerContainer>
    </MainContainer>
  );
};

export default Main;
