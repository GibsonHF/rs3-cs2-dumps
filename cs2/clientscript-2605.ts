//
function script2605(int0: number): void {
    if ((int0 == -1 as obj)) {
        IF_SETHIDE(true, comp(37, 161));  // ms_smithing_makex:info_scrollbar
        return;
    };
    IF_SETHIDE(false, comp(37, 161));  // ms_smithing_makex:info_scrollbar
    var int1 = item_getparam(int0, 2989);
    if ((int1 == -1 as obj)) {
        int1 = int0;
    };
    IF_SETSIZE(0, 50, 1, 0, comp(37, 166));  // ms_smithing_makex:info_requirements
    IF_SETSIZE(0, 90, 1, 0, comp(37, 168));  // ms_smithing_makex:info_materials
    script7126(2424995, int0);
    var int2 = ((IF_GETY(comp(37, 163)) + IF_GETHEIGHT(comp(37, 163))) + 2);  // ms_smithing_makex:info_value
    var int3 = 0;
    var int4 = ((IF_GETY(comp(37, 167)) + IF_GETHEIGHT(comp(37, 167))) + 2);  // ms_smithing_makex:info_requirements_header
    IF_SETPOSITION(IF_GETX(comp(37, 166)), int2, 0, 0, comp(37, 166));  // ms_smithing_makex:info_requirements
    int3 = script7127(int0, int4, 2424998);
    if ((int3 > int4)) {
        IF_SETHIDE(false, comp(37, 166));  // ms_smithing_makex:info_requirements
        int2 = ((int2 + int3) + 2);
    } else {
        IF_SETHIDE(true, comp(37, 166));  // ms_smithing_makex:info_requirements
    };
    IF_SETPOSITION(IF_GETX(comp(37, 168)), int2, 0, 0, comp(37, 168));  // ms_smithing_makex:info_materials
    int4 = ((IF_GETY(comp(37, 169)) + IF_GETHEIGHT(comp(37, 169))) + 2);  // ms_smithing_makex:info_materials_header
    int3 = script7129(int0, int4, 2425000);
    if ((int3 > int4)) {
        IF_SETHIDE(false, comp(37, 168));  // ms_smithing_makex:info_materials
        int2 = (int2 + int3);
    } else {
        IF_SETHIDE(true, comp(37, 168));  // ms_smithing_makex:info_materials
    };
    if ((IF_GETHEIGHT(comp(37, 162)) < int2)) {  // ms_smithing_makex:info_ingredients_layer
        IF_SETSCROLLSIZE(IF_GETWIDTH(comp(37, 162)), int2, comp(37, 162));  // ms_smithing_makex:info_ingredients_layer
    } else {
        IF_SETSCROLLSIZE(0, 0, comp(37, 162));  // ms_smithing_makex:info_ingredients_layer
    };
    IF_SETSCROLLPOS(0, 0, comp(37, 162));  // ms_smithing_makex:info_ingredients_layer
    script31(2424993, 2424994, 4343, 4340, 4341, 4342, 4337, 4336);
    return;
}