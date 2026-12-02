//
function script21421(): void {
    var int1 = 57016336;
    var int2 = 0;
    var int3 = 0;
    script21417();
    SOUND_VORBIS_VOLUME(36961 as vorbis, 1, 0, 220);
    if ((CC_FINDBYCATEGORY(comp(870, 37), int0, 0) == 1)) {
        int2 = ((CC_GETX() + (CC_GETWIDTH() / 2)) - (IF_GETWIDTH(int1) / 2));
        int3 = ((CC_GETY() + (CC_GETHEIGHT() / 2)) - (IF_GETHEIGHT(int1) / 2));
        IF_SETSCROLLPOS(script12377(int2, 0, MAX(0, (IF_GETSCROLLWIDTH(int1) - IF_GETWIDTH(int1)))), script12377(int3, 0, MAX(0, (IF_GETSCROLLHEIGHT(int1) - IF_GETHEIGHT(int1)))), int1);
        stack(57016337);
        stack(int1);
        script21526();
    };
    if ((CC_FINDBYCATEGORY(comp(870, 37), int0, 7) == 1)) {
        CC_TRIGGEROP(1);
    };
    return;
}