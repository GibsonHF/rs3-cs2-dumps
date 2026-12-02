//
function script21603(): void {
    if ((((((((((((struct_getparam(int0, 9547) != -1 as stat) || (struct_getparam(int0, 9548) != -1 as stat)) || (struct_getparam(int0, 9549) != -1 as stat)) || (struct_getparam(int0, 9553) != -1 as quest)) || (struct_getparam(int0, 9554) != -1 as quest)) || (struct_getparam(int0, 9555) != -1 as quest)) || (STRING_LENGTH(struct_getparam(int0, 2577)) > 0)) || (STRING_LENGTH(struct_getparam(int0, 2578)) > 0)) || (STRING_LENGTH(struct_getparam(int0, 2579)) > 0)) || (STRING_LENGTH(struct_getparam(int0, 2575)) > 0)) || (struct_getparam(int0, 2576) > 0))) {
        stack(1);
        return;
    };
    var int1 = struct_getparam(int0, 2568);
    if ((int1 != -1)) {
        switch (DB_GETROWTABLE(int1)) {
            case 5: {
                if ((DB_GETFIELDCOUNT(int1, 20688) > 0)) {
                    stack(1);
                    return;
                };
                break;
            }
        };
    };
    stack(0);
    return;
}