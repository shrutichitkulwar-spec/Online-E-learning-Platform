import React from "react";
import {
  Flex,
  Box,
  Input,
  Button,
  IconButton,
  useBreakpointValue,
  Text,
  Link,
  useDisclosure,
} from "@chakra-ui/react";
import { FaSearch, FaBars } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { NavBarDrawer } from "../components/NavBarDrawer";

const Navbar = () => {
  const isMobile = useBreakpointValue({ base: true, lg: false });
  const { isOpen, onOpen, onClose } = useDisclosure();
  const navigate = useNavigate();

  return (
    <>
      <Flex
        position="fixed"
        top="0"
        left="0"
        right="0"
        h="80px"
        px={{ base: 5, lg: 12 }}
        align="center"
        justify="space-between"
        bg="white"
        boxShadow="sm"
        zIndex="1000"
      >
        {/* Logo */}
        <Text
          fontSize="2xl"
          fontWeight="800"
          color="#4F46E5"
          cursor="pointer"
          onClick={() => navigate("/")}
        >
          📚 Academia
        </Text>

        {!isMobile && (
          <>
            {/* Search */}
            <Flex flex="1" maxW="450px" mx={10}>
              <Input
                placeholder="Search courses..."
                borderRadius="12px 0 0 12px"
                bg="#F8FAFC"
              />
              <IconButton
                icon={<FaSearch />}
                aria-label="Search"
                bg="#4F46E5"
                color="white"
                borderRadius="0 12px 12px 0"
                _hover={{ bg: "#4338CA" }}
              />
            </Flex>

            {/* Navigation */}
            <Flex gap={8} align="center">
              <Link onClick={() => navigate("/")}>Home</Link>
              <Link>About</Link>
              <Link>Contact</Link>

              <Button
                variant="ghost"
                color="#4F46E5"
                onClick={() => navigate("/login")}
              >
                Login
              </Button>

              <Button
                bg="#4F46E5"
                color="white"
                px={6}
                _hover={{ bg: "#4338CA" }}
                onClick={() => navigate("/signup")}
              >
                Get Started
              </Button>
            </Flex>
          </>
        )}

        {isMobile && (
          <IconButton
            icon={<FaBars />}
            aria-label="Menu"
            variant="ghost"
            fontSize="22px"
            onClick={onOpen}
          />
        )}
      </Flex>

      <NavBarDrawer
        isOpen={isOpen}
        onOpen={onOpen}
        onClose={onClose}
      />
    </>
  );
};

export default Navbar;