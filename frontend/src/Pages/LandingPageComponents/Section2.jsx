import React from "react";
import { Box, Flex, Grid, Text, Icon } from "@chakra-ui/react";
import {
  FaLaptopCode,
  FaRobot,
  FaMobileAlt,
  FaPaintBrush,
  FaCloud,
  FaChartLine,
  FaShieldAlt,
  FaBullhorn,
} from "react-icons/fa";

const categories = [
  { title: "Web Development", icon: FaLaptopCode },
  { title: "Artificial Intelligence", icon: FaRobot },
  { title: "App Development", icon: FaMobileAlt },
  { title: "UI / UX Design", icon: FaPaintBrush },
  { title: "Cloud Computing", icon: FaCloud },
  { title: "Data Science", icon: FaChartLine },
  { title: "Cyber Security", icon: FaShieldAlt },
  { title: "Digital Marketing", icon: FaBullhorn },
];

const Section2 = () => {
  return (
    <Box py={20} px={8} bg="white">
      <Text
        textAlign="center"
        fontSize={{ base: "2xl", md: "4xl" }}
        fontWeight="700"
        color="#111827"
      >
        Explore Popular Categories
      </Text>

      <Text
        textAlign="center"
        color="gray.600"
        mt={3}
        mb={12}
        fontSize="lg"
      >
        Learn today's most in-demand skills from industry experts.
      </Text>

      <Grid
        templateColumns={{
          base: "repeat(2,1fr)",
          md: "repeat(4,1fr)",
        }}
        gap={8}
      >
        {categories.map((item) => (
          <Flex
            key={item.title}
            direction="column"
            align="center"
            justify="center"
            bg="#F8FAFC"
            p={8}
            borderRadius="20px"
            boxShadow="md"
            cursor="pointer"
            transition="0.3s"
            _hover={{
              transform: "translateY(-8px)",
              bg: "#EEF2FF",
            }}
          >
            <Icon
              as={item.icon}
              boxSize={10}
              color="#4F46E5"
              mb={4}
            />

            <Text
              textAlign="center"
              fontWeight="600"
            >
              {item.title}
            </Text>
          </Flex>
        ))}
      </Grid>
    </Box>
  );
};

export default Section2;