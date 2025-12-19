import { BottomPagiBox, ItemPAgiBoxArrow, ItemPAgiBoxContent } from "./styled";
import PrevIcon from "../../assets/icons/caretprev.svg";
import NextIcon from "../../assets/icons/caretnext.svg";

interface Props {
  count?: number;
  activeNumber?: number;
  maxItems?: number;
  ellipsisClicked?: boolean;
  setActiveIndex?: Function;
  // divisor: number;
}

export default ({
  count = 0,
  maxItems = 5,
  activeNumber,
  ellipsisClicked,
  setActiveIndex,
}: // divisor,
Props) => {
  maxItems = count < maxItems ? count : maxItems;

  const displayContent = () => {
    if (!count) return null;
    let numberOfItems = ellipsisClicked ? count : maxItems;
    let arrComponent = [];
    let chosenArray = activeNumber ? [activeNumber] : [];
    if (!ellipsisClicked) {
      let chCount = maxItems;
      // let chCount = activeNumber ? maxItems - 1 : maxItems;
      let cnt = Math.floor(chCount / 2);
      for (let j = 1; j <= cnt; j++) {
        chosenArray.push(j);
      }
      let jcount = 0;
      for (let j = count; jcount <= cnt; j--) {
        chosenArray.push(j);
        jcount++;
      }
      console.log(cnt, "cnt", chosenArray);
    }

    if (ellipsisClicked) {
      for (let i = 1; i <= numberOfItems; i++) {
        arrComponent.push(
          <ItemPAgiBoxContent
            active={activeNumber === i}
            onClick={() => exactPage(i)}
          >
            {i}
          </ItemPAgiBoxContent>
        );
      }
    } else {
      chosenArray.sort();
      chosenArray = chosenArray.filter(
        (item: number, index: number, arr: any) => arr.indexOf(item) === index
      );
      let newCHosenArray = [];
      for (let i = 0; i < chosenArray.length; i++) {
        if (i > 0 && chosenArray[i] - chosenArray[i - 1] > 1)
          newCHosenArray.push("...");
        newCHosenArray.push(chosenArray[i]);
      }
      arrComponent = newCHosenArray.map((item: any, index: number) => (
        <ItemPAgiBoxContent
          key={`C${index}`}
          active={activeNumber === item}
          onClick={() => exactPage(item)}
        >
          {item}
        </ItemPAgiBoxContent>
      ));
    }

    return arrComponent;
  };

  const prevPage = () => {
    if (setActiveIndex && activeNumber && activeNumber > 1) {
      setActiveIndex(activeNumber - 1);
    }
  };

  const exactPage = (i: number | string) => {
    if (setActiveIndex && typeof i === "number") {
      setActiveIndex(i);
    }
  };
  const nextPage = () => {
    if (setActiveIndex && activeNumber && activeNumber < count) {
      setActiveIndex(activeNumber + 1);
    }
  };

  return !count || count <= 0 ? null : (
    <BottomPagiBox>
      <ItemPAgiBoxArrow onClick={prevPage} active={Number(activeNumber) > 1}>
        <img src={PrevIcon} alt="" />
      </ItemPAgiBoxArrow>
      {displayContent()}
      <ItemPAgiBoxArrow
        right
        active={Number(activeNumber) < count}
        onClick={nextPage}
      >
        <img src={NextIcon} alt="" />
      </ItemPAgiBoxArrow>
    </BottomPagiBox>
  );
};
