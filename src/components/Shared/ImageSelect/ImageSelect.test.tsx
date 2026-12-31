import {fireEvent, render, screen} from "@testing-library/react";

import {ImageSelect} from "./ImageSelect";

const OPTIONS = [
    {value: 3, label: "0: a.fits"},
    {value: 5, label: "1: b.fits"}
];

describe("ImageSelect", () => {
    test("shows the label of the selected option over the list", () => {
        const {container, rerender} = render(<ImageSelect value={5} options={OPTIONS} onChange={rs.fn()} />);
        const text = container.querySelector(".image-select-text");
        expect(text?.textContent).toBe("1: b.fits");
        rerender(<ImageSelect value={3} options={OPTIONS} onChange={rs.fn()} />);
        expect(text?.textContent).toBe("0: a.fits");
    });

    test("shows another text if one is given", () => {
        const {container} = render(<ImageSelect value="" options={OPTIONS} shownText="base" onChange={rs.fn()} />);
        expect(container.querySelector(".image-select-text")?.textContent).toBe("base");
    });

    test("tells which image was chosen", () => {
        const onChange = rs.fn((event: React.ChangeEvent<HTMLSelectElement>) => event.currentTarget.value);
        render(<ImageSelect value={3} options={OPTIONS} onChange={onChange} />);
        fireEvent.change(screen.getByRole("combobox"), {target: {value: "5"}});
        expect(onChange).toHaveReturnedWith("5");
    });
});
