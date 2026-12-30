import * as React from "react";
import {rs} from "@rstest/core";
import {fireEvent, render, screen} from "@testing-library/react";

import {NumStepsInputComponent} from "./NumStepsInputComponent";

const InputWithValue = ({onChange}: {onChange: ReturnType<typeof rs.fn>}) => {
    const [numSteps, setNumSteps] = React.useState(0);
    onChange.mockImplementation(setNumSteps);
    return (
        <>
            <NumStepsInputComponent numSteps={numSteps} onChange={onChange} data-testid="input" />
            <button onClick={() => setNumSteps(5)}>Script</button>
            <span data-testid="value">{numSteps}</span>
        </>
    );
};

test("the number of steps is set while it is typed, and a wrong one is put back at the end", () => {
    const onChange = rs.fn();
    render(<InputWithValue onChange={onChange} />);
    const input = screen.getByTestId<HTMLInputElement>("input");
    const type = (value: string) => {
        fireEvent.change(input, {target: {value}});
        return [screen.getByTestId("value").textContent, input.value];
    };

    expect(type("1")).toEqual(["0", "1"]);
    expect(type("12")).toEqual(["12", "12"]);
    expect(type("1")).toEqual(["12", "1"]);
    fireEvent.blur(input);
    expect(input.value).toBe("12");
    expect(type("65")).toEqual(["12", "65"]);
    fireEvent.keyDown(input, {key: "Enter"});
    expect(input.value).toBe("12");
    expect(type("")).toEqual(["0", ""]);
    fireEvent.click(screen.getByText("Script"));
    expect(input.value).toBe("5");
});
