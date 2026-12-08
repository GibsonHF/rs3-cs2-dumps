//
function script21729(): void {
    var int2 = script8582(37600);
    if ((int1 == 1)) {
        CC_SETGRAPHIC(-1 as graphic);
        stack(21730);
        stack(int0);
        stack(int2);
        CC_SETONMOUSEOVER("ii");
        int2 = script8582(27841);
        stack(21730);
        stack(int0);
        stack(int2);
        CC_SETONMOUSELEAVE("ii");
        CC_SETONCLICK(callback());
        CC_SETONRELEASE(callback());
    } else {
        script723(93782016, 31739, script13859(139, 1, 4, 0), int0);
    };
    return;
}