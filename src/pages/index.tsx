import * as React from 'react'

import { Link as GatsbyLink } from 'gatsby'
import { StaticImage } from 'gatsby-plugin-image'

import { Box, Flex, Heading, Icon, Image, Link, SimpleGrid, Text, VStack } from '@chakra-ui/react'

import { SiPython, SiReact, SiTypescript } from 'react-icons/si'

import Seo from '../components/Seo'
import { usePosts } from '../providers/postProvider'

const stackIcons = [
    { icon: SiTypescript, label: 'TypeScript' },
    { icon: SiReact, label: 'React' },
    { icon: SiPython, label: 'Python' },
]

const IndexPage = () => {
    const latestPosts = usePosts()
        .filter(
            (post) =>
                ['article', 'projects'].includes(post.frontmatter.category) &&
                post.frontmatter.summary
        )
        .sort((a, b) => Date.parse(b.frontmatter.date) - Date.parse(a.frontmatter.date))
        .slice(0, 2)

    return (
        <>
            <Seo />
            <Box style={{ position: 'relative' }}>
                <StaticImage
                    alt="Tony by the ocean"
                    src="../../static/images/tony_tettinger.jpeg"
                    placeholder="blurred"
                    quality={100}
                    loading="eager"
                    style={{
                        width: '100%',
                        maxHeight: '320px',
                        borderRadius: '0.5rem',
                        filter: 'contrast(1.05) saturate(0.95) brightness(0.98)',
                    }}
                />
                <Flex
                    as="ul"
                    aria-label="Current stack"
                    listStyleType="none"
                    position="absolute"
                    right="8%"
                    top="40%"
                    gap={{ base: 2, md: 4 }}
                    p={0}
                    m={0}
                    color="gray.900"
                >
                    {stackIcons.map(({ icon: IconComponent, label }) => (
                        <Box as="li" key={label} title={label}>
                            <Icon
                                as={IconComponent}
                                role="img"
                                aria-label={label}
                                w={{ base: 10, md: 14 }}
                                h={{ base: 10, md: 14 }}
                            />
                        </Box>
                    ))}
                    <Box as="li" title="Claude">
                        <Image
                            src="/icons/claude.svg"
                            alt="Claude"
                            w={{ base: 10, md: 14 }}
                            h={{ base: 10, md: 14 }}
                        />
                    </Box>
                </Flex>
            </Box>
            <VStack spacing={4} my={6} align="start" maxW="720px">
                <Text as="h1" fontSize="2xl" fontWeight="bold">
                    Antal “Tony” Tettinger
                </Text>

                <Text fontSize="md" fontWeight="medium">
                    Senior Product Engineer · Berlin
                </Text>

                <Text fontSize="lg">
                    I architect and build user-centric web experiences that balance craft,
                    performance, and business impact. My work emphasizes quality, maintainable
                    systems, and long-term value.
                </Text>
            </VStack>
            {latestPosts.length > 0 && (
                <Box as="section" aria-labelledby="latest-heading" my={8}>
                    <Heading as="h2" id="latest-heading" fontSize="xl" mb={4}>
                        Latest
                    </Heading>
                    <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6}>
                        {latestPosts.map(({ id, frontmatter }) => (
                            <Box key={id}>
                                <Text fontSize="sm" mb={2}>
                                    {frontmatter.category === 'article' ? 'Article' : 'Project'}
                                </Text>
                                <Heading as="h3" fontSize="lg" mb={2}>
                                    <Link
                                        as={GatsbyLink}
                                        to={
                                            frontmatter.category === 'article'
                                                ? `/articles/${frontmatter.slug}/`
                                                : '/projects/'
                                        }
                                    >
                                        {frontmatter.title}
                                    </Link>
                                </Heading>
                                <Text>{frontmatter.summary}</Text>
                            </Box>
                        ))}
                    </SimpleGrid>
                </Box>
            )}
        </>
    )
}
export default IndexPage
