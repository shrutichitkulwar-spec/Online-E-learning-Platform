import React from "react";
import { Box, Flex, Grid, Heading, Link, Text } from "@chakra-ui/react";

const Footer = () => {
  return (
    <Box bg="#111827" color="white" pt={16} pb={8} px={10}>
      <Grid
        templateColumns={{
          base: "1fr",
          md: "repeat(4,1fr)",
        }}
        gap={10}
      >
        <Box>
          <Heading size="md" mb={4}>
            📚 Academia
          </Heading>

          <Text color="gray.400">
            Empowering learners through high-quality online education and
            industry-focused courses.
          </Text>
        </Box>

        <Box>
          <Heading size="sm" mb={4}>
            Explore
          </Heading>

          <Link display="block" mb={2}>
            Home
          </Link>

          <Link display="block" mb={2}>
            Courses
          </Link>

          <Link display="block" mb={2}>
            Categories
          </Link>

          <Link display="block">
            Certifications
          </Link>
        </Box>

        <Box>
          <Heading size="sm" mb={4}>
            Company
          </Heading>

          <Link display="block" mb={2}>
            About
          </Link>

          <Link display="block" mb={2}>
            Instructors
          </Link>

          <Link display="block" mb={2}>
            Careers
          </Link>

          <Link display="block">
            Contact
          </Link>
        </Box>

        <Box>
          <Heading size="sm" mb={4}>
            Support
          </Heading>

          <Link display="block" mb={2}>
            Help Center
          </Link>

          <Link display="block" mb={2}>
            FAQs
          </Link>

          <Link display="block" mb={2}>
            Privacy Policy
          </Link>

          <Link display="block">
            Terms & Conditions
          </Link>
        </Box>
      </Grid>

      <Flex
        mt={12}
        borderTop="1px solid #374151"
        pt={6}
        justify="center"
      >
        <Text color="gray.400">
          © 2026 Academia. All Rights Reserved.
        </Text>
      </Flex>
    </Box>
  );
};

export default Footer;