//
function script21589(): void {
    var string0 = "<sprite=21341> ";
    var string1 = "<br><sprite=21341> ";
    var int2 = -1 as obj;
    var int3 = -1 as struct;
    var string2 = "";
    var int4 = -1 as obj;
    var int5 = -1 as struct;
    int4 = item_getparam(int0, 2650);
    int5 = item_getparam(int0, 2990);
    int2 = item_getparam(int0, 2655);
    int3 = item_getparam(int0, 2675);
    if (((int4 != -1 as obj) || (int5 != -1 as struct))) {
        stack(string0);
        stack(int0);
        stack(1);
        stack(string1);
        script21277();
        string2 = ``;
        stack("Base Tools");
        stack(int1);
        script21579();
        var int1 = [];
        stack(string2);
        stack(int1);
        script21580();
        int1 = [];
    };
    if (((int2 != -1 as obj) || (int3 != -1 as struct))) {
        string2 = `${string0}${script12104(int0, 1, string1)}`;
        stack(`Base Ingredients (${OC_NAME(int0)})`);
        stack(int1);
        script21579();
        int1 = [];
        stack(string2);
        stack(int1);
        script21580();
        int1 = [];
    };
    stack(int1);
    return;
}