import AppLayout from './AppLayout';

const About = () => {
  return (
    <AppLayout>
      <section className="space-y-2 border-t border-border pt-5">
        <h2 className="text-sm font-semibold text-text-primary">
          About CSS Toolkit
        </h2>

        <p className="text-sm leading-6 text-text-secondary">
          CSS Toolkit brings essential CSS utilities together in one place,
          helping developers format, minify, validate, and convert CSS to SCSS
          without switching between multiple tools.
        </p>
      </section>
    </AppLayout>
  );
};

export default About;
