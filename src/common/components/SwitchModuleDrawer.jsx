import {Drawer, Space} from "antd";
import {RadioGroup} from "@headlessui/react";
import {useState} from "react";
import {CheckCircleIcon} from "@heroicons/react/20/solid/index.js";
import imprestImage from "../../assets/images/imprest.png";
import paymentImage from "../../assets/images/payment.png";

export default function SwitchModuleDrawer({placement,onClose,open}) {
    const plans = [
        { name: 'Hobby', ram: '8GB', cpus: '4 CPUs', disk: '160 GB SSD disk', price: '$40' },
        { name: 'Startup', ram: '12GB', cpus: '6 CPUs', disk: '256 GB SSD disk', price: '$80' },
        { name: 'Business', ram: '16GB', cpus: '8 CPUs', disk: '512 GB SSD disk', price: '$160' },
        { name: 'Enterprise', ram: '32GB', cpus: '12 CPUs', disk: '1024 GB SSD disk', price: '$240' },
    ]

    function classNames(...classes) {
        return classes.filter(Boolean).join(' ')
    }

    const [selected, setSelected] = useState(plans[0])

    const getSelectedModule = (selectedPlan) => {
        console.log(selectedPlan);
        setSelected(selectedPlan);
    };

    return(
        <>
            <Drawer
                placement={placement}
                width={350}
                onClose={onClose}
                open={open}
                extra={
                    <Space>
                        <button
                            onClick={onClose}
                            type="button"
                            className="inline-flex items-center gap-x-1.5 rounded-md bg-primary
                             px-2.5 py-1.5 text-sm font-semibold text-white shadow-sm hover:bg-red-900
                             focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2
                             focus-visible:outline-red-800"
                        >
                            <CheckCircleIcon className="-ml-0.5 h-5 w-5" aria-hidden="true" />
                            LogOut
                        </button>
                    </Space>
                }
            >
                <h1 className="font-semibold pb-4"> Switch Module</h1>
                <RadioGroup value={selected} onChange={(value) => getSelectedModule(value)}>
                    <RadioGroup.Label className="sr-only">Server size</RadioGroup.Label>
                    <div className="space-y-4">
                        <RadioGroup.Option
                            key='imprest'
                            value="imprest"
                            className={({ active }) =>
                                classNames(
                                    active ? 'border-gray-300 ring-2 ring-gray-300' : 'border-gray-300',
                                    'relative block cursor-pointer rounded-lg border bg-white px-4 py-2 shadow-sm focus:outline-none sm:flex sm:justify-between'
                                )
                            }
                        >
                            {({ active, checked }) => (
                                <>
                                    <div className="flex items-center">
                                        <RadioGroup.Description
                                            as="span"
                                            className="mt-2 flex-shrink-0"
                                        >
                                            <img
                                                src={imprestImage}
                                                alt="Description of the image"
                                                className="w-8 h-8 mr-2"
                                            />
                                        </RadioGroup.Description>
                                        <RadioGroup.Label as="span" className="font-medium text-gray-900 ml-4">
                                            Imprest Module
                                        </RadioGroup.Label>
                                    </div>
                                    <span
                                        className={classNames(
                                            active ? 'border' : 'border-2',
                                            checked ? 'border-gray-300' : 'border-transparent',
                                            'pointer-events-none absolute -inset-px rounded-lg'
                                        )}
                                        aria-hidden="true"
                                    />
                                </>
                            )}
                        </RadioGroup.Option>
                        <RadioGroup.Option
                            key='payment'
                            value="payment"
                            className={({ active }) =>
                                classNames(
                                    active ? 'border-gray-300 ring-2 ring-gray-300' : 'border-gray-300',
                                    'relative block cursor-pointer rounded-lg border bg-white px-4 py-2 shadow-sm focus:outline-none sm:flex sm:justify-between'
                                )
                            }
                        >
                            {({ active, checked }) => (
                                <>
                                    <div className="flex items-center">
                                        <RadioGroup.Description
                                            as="span"
                                            className="mt-2 flex-shrink-0"
                                        >
                                            <img
                                                src={paymentImage}
                                                alt="Description of the image"
                                                className="w-8 h-8 mr-2"
                                            />
                                        </RadioGroup.Description>
                                        <RadioGroup.Label as="span" className="font-medium text-gray-900 ml-4">
                                            Payment Module
                                        </RadioGroup.Label>
                                    </div>
                                    <span
                                        className={classNames(
                                            active ? 'border' : 'border-2',
                                            checked ? 'border-gray-300' : 'border-transparent',
                                            'pointer-events-none absolute -inset-px rounded-lg'
                                        )}
                                        aria-hidden="true"
                                    />
                                </>
                            )}
                        </RadioGroup.Option>
                    </div>
                </RadioGroup>
            </Drawer>
        </>
    )

}