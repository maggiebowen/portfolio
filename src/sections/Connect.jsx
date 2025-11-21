import React from 'react';
import Button from '../components/Button';
import { Mail } from 'lucide-react';

const Connect = () => {
    return (
        <section id="connect" className="py-32 px-6 text-center">
            <div className="max-w-4xl mx-auto">
                <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8">
                    Have an idea? <br />
                    Let's build it together.
                </h2>
                <p className="text-xl text-secondary mb-12 max-w-2xl mx-auto">
                    I'm currently available for new projects. If you have a project in mind
                    or just want to say hi, feel free to get in touch.
                </p>
                <Button className="text-xl px-10 py-5 mx-auto">
                    <Mail className="mr-2" /> hello@danielsun.space
                </Button>
            </div>
        </section>
    );
};

export default Connect;
