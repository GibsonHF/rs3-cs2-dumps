//
function script21550(): void {
    var int4 = -1;
    var int5 = -1;
    var int6 = -1;
    var int7 = -1;
    var int8 = -1;
    var int9 = -1;
    var int10 = -1;
    var int11 = -1;
    var int12 = -1;
    var int13 = -1;
    var int14 = -1;
    if (((int0 == comp(-1, 65535)) || (int2 == -1))) {
        return;
    };
    if ((int0 == comp(365, 20))) {  // settings:set_value
        if ((int1 > 3200)) {
            if ((int1 <= (3200 + (18 * 14)))) {
                int10 = ((((int1 - 3200) - 1) / 14) + 1);
                int11 = (MODULO(((int1 - 3200) - 1), 14) + 1);
                if ((CC_FIND(int0, int1) == 1)) {
                    int4 = CC_GETGRAPHIC();
                    int5 = CC_GETINVOBJECT();
                } else {
                    return;
                };
            } else {
                int14 = script11786(int0);
                int11 = script7980(int0);
                if ((int14 != -1)) {
                    if ((int11 > 0)) {
                        if ((int11 <= 14)) {
                            int10 = script11800(int14);
                            int8 = script7974(script11799(int14), int11);
                            if ((IF_FIND(int8) == 1)) {
                                int4 = CC_GETGRAPHIC();
                                int5 = CC_GETINVOBJECT();
                            } else {
                                return;
                            };
                        } else {
                            stack(int0);
                            stack(int1);
                            script21795();
                            int4 = [];
                            if ((int1 != -1)) {
                                if ((CC_FIND(int0, int1) == 1)) {
                                    int5 = CC_GETINVOBJECT();
                                } else if ((IF_FIND(int0) == 1)) {
                                    int5 = CC_GETINVOBJECT();
                                };
                            } else if ((IF_FIND(int0) == 1)) {
                                int5 = CC_GETINVOBJECT();
                            };
                        };
                    } else {
                        stack(int0);
                        stack(int1);
                        script21795();
                        int4 = [];
                        if ((int1 != -1)) {
                            if ((CC_FIND(int0, int1) == 1)) {
                                int5 = CC_GETINVOBJECT();
                            } else if ((IF_FIND(int0) == 1)) {
                                int5 = CC_GETINVOBJECT();
                            };
                        } else if ((IF_FIND(int0) == 1)) {
                            int5 = CC_GETINVOBJECT();
                        };
                    };
                } else {
                    stack(int0);
                    stack(int1);
                    script21795();
                    int4 = [];
                    if ((int1 != -1)) {
                        if ((CC_FIND(int0, int1) == 1)) {
                            int5 = CC_GETINVOBJECT();
                        } else if ((IF_FIND(int0) == 1)) {
                            int5 = CC_GETINVOBJECT();
                        };
                    } else if ((IF_FIND(int0) == 1)) {
                        int5 = CC_GETINVOBJECT();
                    };
                };
            };
        } else {
            int14 = script11786(int0);
            int11 = script7980(int0);
            if ((int14 != -1)) {
                if ((int11 > 0)) {
                    if ((int11 <= 14)) {
                        int10 = script11800(int14);
                        int8 = script7974(script11799(int14), int11);
                        if ((IF_FIND(int8) == 1)) {
                            int4 = CC_GETGRAPHIC();
                            int5 = CC_GETINVOBJECT();
                        } else {
                            return;
                        };
                    } else {
                        stack(int0);
                        stack(int1);
                        script21795();
                        int4 = [];
                        if ((int1 != -1)) {
                            if ((CC_FIND(int0, int1) == 1)) {
                                int5 = CC_GETINVOBJECT();
                            } else if ((IF_FIND(int0) == 1)) {
                                int5 = CC_GETINVOBJECT();
                            };
                        } else if ((IF_FIND(int0) == 1)) {
                            int5 = CC_GETINVOBJECT();
                        };
                    };
                } else {
                    stack(int0);
                    stack(int1);
                    script21795();
                    int4 = [];
                    if ((int1 != -1)) {
                        if ((CC_FIND(int0, int1) == 1)) {
                            int5 = CC_GETINVOBJECT();
                        } else if ((IF_FIND(int0) == 1)) {
                            int5 = CC_GETINVOBJECT();
                        };
                    } else if ((IF_FIND(int0) == 1)) {
                        int5 = CC_GETINVOBJECT();
                    };
                };
            } else {
                stack(int0);
                stack(int1);
                script21795();
                int4 = [];
                if ((int1 != -1)) {
                    if ((CC_FIND(int0, int1) == 1)) {
                        int5 = CC_GETINVOBJECT();
                    } else if ((IF_FIND(int0) == 1)) {
                        int5 = CC_GETINVOBJECT();
                    };
                } else if ((IF_FIND(int0) == 1)) {
                    int5 = CC_GETINVOBJECT();
                };
            };
        };
    } else {
        int14 = script11786(int0);
        int11 = script7980(int0);
        if ((int14 != -1)) {
            if ((int11 > 0)) {
                if ((int11 <= 14)) {
                    int10 = script11800(int14);
                    int8 = script7974(script11799(int14), int11);
                    if ((IF_FIND(int8) == 1)) {
                        int4 = CC_GETGRAPHIC();
                        int5 = CC_GETINVOBJECT();
                    } else {
                        return;
                    };
                } else {
                    stack(int0);
                    stack(int1);
                    script21795();
                    int4 = [];
                    if ((int1 != -1)) {
                        if ((CC_FIND(int0, int1) == 1)) {
                            int5 = CC_GETINVOBJECT();
                        } else if ((IF_FIND(int0) == 1)) {
                            int5 = CC_GETINVOBJECT();
                        };
                    } else if ((IF_FIND(int0) == 1)) {
                        int5 = CC_GETINVOBJECT();
                    };
                };
            } else {
                stack(int0);
                stack(int1);
                script21795();
                int4 = [];
                if ((int1 != -1)) {
                    if ((CC_FIND(int0, int1) == 1)) {
                        int5 = CC_GETINVOBJECT();
                    } else if ((IF_FIND(int0) == 1)) {
                        int5 = CC_GETINVOBJECT();
                    };
                } else if ((IF_FIND(int0) == 1)) {
                    int5 = CC_GETINVOBJECT();
                };
            };
        } else {
            stack(int0);
            stack(int1);
            script21795();
            int4 = [];
            if ((int1 != -1)) {
                if ((CC_FIND(int0, int1) == 1)) {
                    int5 = CC_GETINVOBJECT();
                } else if ((IF_FIND(int0) == 1)) {
                    int5 = CC_GETINVOBJECT();
                };
            } else if ((IF_FIND(int0) == 1)) {
                int5 = CC_GETINVOBJECT();
            };
        };
    };
    if ((int2 == 23920660)) {
        if ((int3 > 3200)) {
            if ((int3 <= (3200 + (18 * 14)))) {
                int12 = ((((int3 - 3200) - 1) / 14) + 1);
                int13 = (MODULO(((int3 - 3200) - 1), 14) + 1);
                if ((CC_FIND(int2, int3) == 1)) {
                    int6 = CC_GETGRAPHIC();
                    int7 = CC_GETINVOBJECT();
                } else {
                    return;
                };
            } else {
                int14 = script11786(int2);
                int13 = script7980(int2);
                if ((((int14 != -1) && (int13 > 0)) && (int13 <= 14))) {
                    int12 = script11800(int14);
                    int9 = script7974(script11799(int14), int13);
                    if ((IF_FIND(int9) == 1)) {
                        int6 = CC_GETGRAPHIC();
                        int7 = CC_GETINVOBJECT();
                    } else {
                        return;
                    };
                };
            };
        } else {
            int14 = script11786(int2);
            int13 = script7980(int2);
            if ((((int14 != -1) && (int13 > 0)) && (int13 <= 14))) {
                int12 = script11800(int14);
                int9 = script7974(script11799(int14), int13);
                if ((IF_FIND(int9) == 1)) {
                    int6 = CC_GETGRAPHIC();
                    int7 = CC_GETINVOBJECT();
                } else {
                    return;
                };
            };
        };
    } else {
        int14 = script11786(int2);
        int13 = script7980(int2);
        if ((((int14 != -1) && (int13 > 0)) && (int13 <= 14))) {
            int12 = script11800(int14);
            int9 = script7974(script11799(int14), int13);
            if ((IF_FIND(int9) == 1)) {
                int6 = CC_GETGRAPHIC();
                int7 = CC_GETINVOBJECT();
            } else {
                return;
            };
        };
    };
    if (((((int12 < 1) && (int2 != 96796700)) && (int2 != 96796699)) && (int2 != 96796701))) {
        return;
    };
    if (((int10 == int12) && (int11 == int13))) {
        return;
    };
    if ((int12 > 0)) {
        stack(int12);
        stack(int13);
        stack(int4);
        stack(int5);
        script21551();
    };
    if ((int10 > 0)) {
        stack(int10);
        stack(int11);
        stack(int6);
        stack(int7);
        script21551();
    };
    return;
}