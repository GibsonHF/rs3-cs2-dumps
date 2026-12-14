//
function script21710(): void {
    stack(int0);
    script21715();
    var int3 = [];
    var int4 = 1;
    var int5 = 0;
    var int6 = 1;
    var int7 = -1;
    stack(int0);
    script21720();
    var int8 = [];
    var int9 = -1;
    var int10 = varclient_8614;
    var int11 = varclient_8617;
    stack(int0);
    stack(int1);
    script21719();
    if (BRANCH_EQUALS(0)) {
        stack(int0);
        script21717();
        int9 = [];
        var int1 = int9;
    };
    if ((int3 != -1)) {
        if (((int2 == 1) && (int3 == int1))) {
            stack(int0);
            script21714();
            if (BRANCH_EQUALS(1)) {
                return;
            };
            return;
        };
        stack(int0);
        stack(int1);
        script21721();
        if ((int3 != int1)) {
            script8365(int3, int1);
        };
        stack(int0);
        stack(int1);
        script21711();
        script13842(int0);
        return;
    };
    stack(int0);
    stack(int1);
    script21721();
    script10535(int0);
    if (((int1 != int0) && (varclient_8613 == 2))) {
        varclient_8614 = int10;
        varclient_8617 = int11;
    };
    script8361(int0);
    while ((int6 < 8)) {
        stack(int0);
        stack(int6);
        script21718();
        int7 = [];
        if ((int7 != -1)) {
            stack(int0);
            stack(int7);
            script21719();
            if (BRANCH_EQUALS(1)) {
                script8362(int0, int7, int4);
                int4 = (int4 + 1);
            };
        };
        int6 = (int6 + 1);
    };
    stack(int0);
    stack(int1);
    script21722();
    int5 = [];
    script8378(0, int0);
    script8359(int0, int4, int5);
    script8370(int0, 0);
    script8390(int0);
    if ((int1 != int0)) {
        script8365(int0, int1);
        script10535(int1);
    };
    stack(int0);
    stack(int1);
    script21711();
    script13842(int0);
    return;
}