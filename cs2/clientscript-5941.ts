//
function script5941(int0: number): [number, number, string] {
    var int1 = -1;
    var int2 = -1;
    var string0 = "";
    if ((int0 == 0)) {
        int1 = 10093;
        int2 = 10094;
        string0 = "Manual";
    } else if (((int0 == 1) || (int0 == 4))) {
        int1 = 10091;
        int2 = 10092;
        string0 = "Revolution";
        if ((int0 == 4)) {
            string0 = "Auto Revolution";
        };
    } else if ((int0 == 3)) {
        int1 = 1817;
        int2 = 1817;
        string0 = "Legacy";
    };
    return [int1, int2, string0];
}