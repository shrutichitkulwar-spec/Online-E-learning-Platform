import {
  Button,
  Flex,
  Image,
  Text,
  Box,
} from "@chakra-ui/react";

import { useNavigate } from "react-router-dom";
import sectionImage from "../../asset/sectionImage.png";

const Section6 = () => {
  const navigate = useNavigate();

  return (
    <Flex
      bg="#EEF2FF"
      py={20}
      px={10}
      align="center"
      justify="space-between"
      direction={{
        base: "column",
        lg: "row",
      }}
      gap={10}
    >
      <Box flex="1">
        <Image
          src={sectionImage}
          maxW="550px"
          mx="auto"
        />
      </Box>

      <Flex
        flex="1"
        direction="column"
        gap={6}
      >
        <Text
          fontSize={{
            base: "3xl",
            md: "5xl",
          }}
          fontWeight="700"
          color="#111827"
        >
          Build Your Future with Academia
        </Text>

        <Text
          color="gray.600"
          fontSize="lg"
          lineHeight="2"
        >
          Learn from experienced instructors, work on
          practical projects, earn certificates, and
          prepare yourself for today's most in-demand
          careers.

          Whether you're starting your journey or
          upgrading your skills, Academia helps you
          learn at your own pace.
        </Text>

        <Button
          w="220px"
          bg="#4F46E5"
          color="white"
          size="lg"
          _hover={{
            bg: "#4338CA",
          }}
          onClick={() => navigate("/signup")}
        >
          Start Learning
        </Button>
      </Flex>
    </Flex>
  );
};

export default Section6;