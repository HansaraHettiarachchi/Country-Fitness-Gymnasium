import { useState } from "react";
import DatePicker from "../../components/form/date-picker";
import Input from "../../components/form/input/InputField";
import Radio from "../../components/form/input/Radio";
import Label from "../../components/form/Label";
import Select from "../../components/form/Select";
import Checkbox from "../../components/form/input/Checkbox";
import Button from "../../components/ui/button/Button";

const options = [
    { value: "marketing", label: "Marketing" },
    { value: "template", label: "Template" },
    { value: "development", label: "Development" },
];

export default function AddNewMember() {
    const [selectedValue, setSelectedValue] = useState<string>("option2");

    const handleRadioChange = (value: string) => {
        setSelectedValue(value);
    };

    return (
        <div className="container mx-auto rounded-lg border border-white dark:border-gray-700 bg-white z-1 dark:bg-gray-900">
            <div className="p-4">
                <h1 className="text-xl font-semibold mb-4  text-gray-700 dark:text-gray-400">Add New Member</h1>

                <div className="mx-5">

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 mt-5">
                        <div className="sm:col-span-1">
                            <Label htmlFor="fname">First Name <span className="text-error-500">*</span></Label>
                            <Input
                                type="text"
                                id="fname"
                                name="fname"
                                error={true}
                                hint="Invalid first name"
                                placeholder="Enter your first name"
                            />
                        </div>
                        <div className="sm:col-span-1">
                            <Label htmlFor="fname">Last Name <span className="text-error-500">*</span></Label>
                            <Input
                                type="text"
                                id="lname"
                                name="lname"
                                placeholder="Enter your last name"
                            />
                        </div>
                    </div>


                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 mt-5">
                        <div className="sm:col-span-1">
                            <Label>
                                Mobile Number <span className="text-error-500">*</span>
                            </Label>
                            <Input
                                type="text"
                                id="mobile"
                                name="mobile"
                                placeholder="Enter your mobile number"
                            />
                        </div>

                        <div className="sm:col-span-1">
                            <Label>
                                Date Of Birth <span className="text-error-500">*</span>
                            </Label>
                            <DatePicker
                                id="dob"
                                placeholder="Select your date of birth"
                                onChange={(dates, currentDateString) => {
                                    console.log({ dates, currentDateString });
                                }}
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 mt-5">
                        <div className="sm:col-span-1">
                            <Label>
                                NIC Number
                            </Label>
                            <Input
                                type="text"
                                id="nic"
                                name="nic"
                                placeholder="Enter your NIC Number"
                            />
                        </div>

                        <div className="sm:col-span-1">
                            <Label>
                                Occupation <span className="text-error-500">*</span>
                            </Label>
                            <Input
                                type="text"
                                id="occupation"
                                name="occupation"
                                placeholder="Enter your occupation"
                            />
                        </div>
                    </div>

                    <div className="mt-5">
                        <Label htmlFor="email">Email <span className="text-error-500">*</span></Label>
                        <Input
                            type="text"
                            id="email"
                            name="email"
                            placeholder="Enter your email"
                        />
                    </div>
                    <div className="mt-5">
                        <Label htmlFor="address">Address <span className="text-error-500">*</span></Label>
                        <Input
                            type="text"
                            id="address"
                            name="address"
                            placeholder="Enter your address"
                        />
                    </div>

                    <div className="mt-5">
                        <Label>Select Membership <span className="text-error-500">*</span></Label>
                        <Select
                            options={options}
                            placeholder="Select Option"
                            onChange={() => { }}
                            className="dark:bg-dark-900"
                        />
                    </div>

                    <div className="mt-5">
                        <Label>Select Gender <span className="text-error-500">*</span></Label>

                        <div className="flex flex-wrap items-center gap-8 ms-3 mt-3">
                            <Radio
                                id="radio1"
                                name="group1"
                                value="option1"
                                checked={selectedValue === "option1"}
                                onChange={handleRadioChange}
                                label="Male"
                            />
                            <Radio
                                id="radio2"
                                name="group1"
                                value="option2"
                                checked={selectedValue === "option2"}
                                onChange={handleRadioChange}
                                label="Female"
                            />
                        </div>
                    </div>

                    <div className="mt-5">
                        <Label>Coaching Advice <span className="text-error-500">*</span></Label>

                        <div className="flex flex-wrap items-center gap-8 ms-3 mt-3">
                            <Radio
                                id="radio1"
                                name="group1"
                                value="option1"
                                checked={selectedValue === "option1"}
                                onChange={handleRadioChange}
                                label="Yes, I need Coaching Advice."
                            />
                            <Radio
                                id="radio2"
                                name="group1"
                                value="option2"
                                checked={selectedValue === "option2"}
                                onChange={handleRadioChange}
                                label="No, I don't need Coaching Advice.
"
                            />
                        </div>
                    </div>

                    <div className="mt-5">
                        <Label>Terms and Conditions <span className="text-error-500">*</span></Label>
                        <div className="flex items-center gap-3 ms-3 mt-3">
                            <Checkbox checked={true} onChange={() => { }} />
                            <span className="block text-sm font-medium text-gray-700 dark:text-gray-400">
                                I carefully read and agree to Trems and Conditions.
                            </span>
                        </div>
                    </div>

                    <div className="mt-7">
                        <Button size="sm" variant="primary" className="px-6 text-[15px] font-medium"> Register </Button>
                    </div>

                </div>
            </div>

        </div>
    )
}
