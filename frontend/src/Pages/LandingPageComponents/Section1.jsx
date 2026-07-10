import { Flex, Text, Button, Image, Box } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";
import teacher from "../../asset/A.png";


const Section1 = () => {
  const navigate = useNavigate();

  return (
    <Box className="hero-bg">
      <Flex
        minH="90vh"
        align="center"
        justify="space-between"
        px={{ base: 6, md: 12, lg: 24 }}
        py={20}
        direction={{ base: "column", lg: "row" }}
        gap={12}
        position="relative"
        zIndex={1}
      >
        {/* Left Section */}
        <Flex
          direction="column"
          flex="1"
          gap={6}
          className="glass-card"
          p={10}
          textAlign={{ base: "center", lg: "left" }}
        >
          <Text
            fontSize={{ base: "16px", md: "18px" }}
            fontWeight="600"
            color="#4F46E5"
            letterSpacing="1px"
          >
            Learn • Grow • Succeed
          </Text>

          <Text
            fontSize={{ base: "42px", md: "58px", lg: "72px" }}
            fontWeight="800"
            lineHeight="1.1"
            color="#111827"
          >
            Learn Without{" "}
            <Text as="span" color="#4F46E5">
              Limits
            </Text>
          </Text>

          <Text
            fontSize={{ base: "18px", md: "20px" }}
            color="gray.600"
            maxW="600px"
          >
            Welcome to{" "}
            <Text as="span" color="#4F46E5" fontWeight="700">
              Academia
            </Text>
            , your all-in-one online learning platform where students master
            in-demand skills through expert-led courses, hands-on projects, and
            interactive learning experiences.
          </Text>

          <Flex
            gap={4}
            mt={4}
            direction={{ base: "column", sm: "row" }}
            justify={{ base: "center", lg: "flex-start" }}
          >
            <Button
              bg="#4F46E5"
              color="white"
              size="lg"
              px={10}
              py={7}
              _hover={{
                bg: "#4338CA",
                transform: "translateY(-2px)",
              }}
              onClick={() => navigate("/signup")}
            >
              Get Started
            </Button>

            <Button
              variant="outline"
              border="2px solid #4F46E5"
              color="#4F46E5"
              size="lg"
              px={10}
              py={7}
              _hover={{
                bg: "#EEF2FF",
              }}
              onClick={() => navigate("/courses")}
            >
              Explore Courses
            </Button>
          </Flex>

          <Flex
            mt={8}
            gap={10}
            justify={{ base: "center", lg: "flex-start" }}
            wrap="wrap"
          >
            <Box>
              <Text fontWeight="bold" fontSize="2xl">
                10K+
              </Text>
              <Text color="gray.500">Students</Text>
            </Box>

            <Box>
              <Text fontWeight="bold" fontSize="2xl">
                250+
              </Text>
              <Text color="gray.500">Courses</Text>
            </Box>

            <Box>
              <Text fontWeight="bold" fontSize="2xl">
                50+
              </Text>
              <Text color="gray.500">Experts</Text>
            </Box>
          </Flex>
        </Flex>

        {/* Right Section */}
        <Box
          flex="1"
          display={{ base: "none", lg: "flex" }}
          justifyContent="center"
        >
          <Image
            src={teacher}
            alt="Academia"
            maxW="650px"
            w="100%"
            objectFit="contain"
            className="float"
          />
        </Box>
      </Flex>
    </Box>
  );
};

export default Section1;