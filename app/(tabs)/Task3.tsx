import { Card } from "@/components/ui/card";
import { GluestackContext } from "@/components/ui/gluestack-ui-provider";
import { Heading } from "@/components/ui/heading";
import { HStack } from "@/components/ui/hstack";
import { ArrowRightIcon, Icon } from "@/components/ui/icon";
import { Image } from "@/components/ui/image";
import { Link, LinkText } from "@/components/ui/link";
import { Text } from "@/components/ui/text";
import { useContext } from "react";
import { SafeAreaView } from "react-native-safe-area-context";

/*
 TASK 3: The card has class bg-background-card, this is currently undefined and needs adding
 to our config. We should add this new var() to each theme. In light theme the color should be
 red, dark theme should be blue, and in our new custom theme, the color should be pink. You don't
 need to use rgba/hex, just the color name will work. 

 - the var for each theme gets set in on config file (components/ui/gluestack-ui-provider/config)
 - nativewind class is set in tailwind.config.js
 - if have time: install radio https://gluestack.io/ui/docs/components/radio and toggle between themes.
 - else call setTheme in a useEffect
*/

export default function Task3() {
  const { setTheme } = useContext(GluestackContext);
  return (
    <SafeAreaView>
      <Card className="p-5 rounded-lg max-w-[360px] m-3 bg-background-card">
        <Image
          source={{
            uri: "https://gluestack.github.io/public-blog-video-assets/yoga.png",
          }}
          className="mb-6 h-[240px] w-full rounded-md aspect-[263/240]"
          alt="image"
        />
        <Text className="text-sm font-normal mb-2 text-typography-700">
          May 15, 2023
        </Text>
        <Heading size="md" className="mb-4">
          The Power of Positive Thinking
        </Heading>
        <Link href="https://gluestack.io/" isExternal>
          <HStack className="items-center">
            <LinkText
              size="sm"
              className="font-semibold text-info-600 no-underline"
            >
              Read Blog
            </LinkText>
            <Icon
              as={ArrowRightIcon}
              size="sm"
              className="text-info-600 mt-0.5 ml-0.5"
            />
          </HStack>
        </Link>
      </Card>
    </SafeAreaView>
  );
}
