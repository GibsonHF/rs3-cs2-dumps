//
function script21783(): void {
    var int3 = 0;
    var int4 = enum_getreversecount(73, 8586 as cs2enum, int0);
    var int5 = -1;
    while ((int3 < int4)) {
        int5 = enum_getreverseindex(73, 41, 8586 as cs2enum, int0, int3);
        WORLDMAP_DISABLEELEMENTCATEGORY(int5, int1);
        if ((int2 == 1)) {
            WORLDMAP_FLASHELEMENTCATEGORY(int5);
        };
        int3 = (int3 + 1);
    };
    return;
}