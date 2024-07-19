import { Button, Heading, Logo, Strong, Text } from "@/components/base";
import { Transportation } from "@/gql/graphql";
import { useCalculatorStore } from "@/stores";

import { RetryButton } from ".";

export function CalculateResult() {
  const { departure, arrival, departureTime, arrivalTime, transportation } =
    useCalculatorStore();
  return (
    <>
      <Heading
        className="animate-fade-in"
        style={{ animationDelay: `${ANIMATION_DELAY * 0}ms` }}
      />
      <Logo className="fixed inset-y-1/2 m-20 animate-fade-out" />
      <Text
        className="animate-fade-in"
        style={{ animationDelay: `${ANIMATION_DELAY * 1}ms` }}
      >
        <Strong>{departure?.name}</Strong>에서 출발해
      </Text>
      <Text
        className="animate-fade-in"
        style={{ animationDelay: `${ANIMATION_DELAY * 2}ms` }}
      >
        <Strong>{arrival?.name}</Strong>에
      </Text>
      <Text
        className="animate-fade-in"
        style={{ animationDelay: `${ANIMATION_DELAY * 3}ms` }}
      >
        <Strong>
          {transportation === Transportation.Pubtrans
            ? "대중교통"
            : transportation === Transportation.Car
            ? "차"
            : transportation === Transportation.Walk
            ? "두 발"
            : transportation === Transportation.Bike
            ? "자전거"
            : null}
        </Strong>
        을 타고
      </Text>
      <Text
        className="animate-fade-in"
        style={{ animationDelay: `${ANIMATION_DELAY * 4}ms` }}
      >
        <Strong>{arrivalTime?.toLocaleString()}</Strong>
        까지 도착하기 위해서는
      </Text>
      <Text
        className="animate-fade-in"
        style={{ animationDelay: `${ANIMATION_DELAY * 5}ms` }}
      >
        <Strong>{departureTime?.toLocaleString()}</Strong>에 출발해야 해요!
      </Text>
      <div
        className="fixed inset-x-0 bottom-8 flex animate-fade-in flex-col gap-3 px-6"
        style={{ animationDelay: `${ANIMATION_DELAY * 6}ms` }}
      >
        <RetryButton>알겠어요</RetryButton>
        {transportation === Transportation.Pubtrans && (
          <Button plain href="/directions">
            자세히 알려주세요
          </Button>
        )}
      </div>
    </>
  );
}

const ANIMATION_DELAY = 500;
