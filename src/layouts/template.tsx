"use client";

import styles from "./template.module.css";
import {
  addFonts,
  addImageAlt,
  asLayoutTemplate,
  ComponentViewportProvider,
  Container,
  cx,
  forwardLoader,
  GeneratedComponentContext,
  getFonts,
  HTMLStyle,
  matchVariant,
  PropertyOverrides,
  ResolveLinks,
  runTasksWithYield,
  useCustomCursors,
  useFallbackRef,
  useHydratedBreakpointVariants,
  withCodeBoundaryForOverrides,
  withFonts,
  withMappedReactProps,
} from "@/deframer";
import { LayoutGroup, motion } from "motion/react";
import * as React from "react";
import Lenis from "@/vendor/lenis";
import Header, * as HeaderInfo from "@/components/header";
import FooterGround from "@/components/footer-ground";
import Menu, * as MenuInfo from "@/components/menu";
import { withHeaderReveal } from "@/code/header-tone";
import { withMenu } from "@/code/menu-motion";

const FooterGroundFonts = getFonts(FooterGround);
const HeaderWithHeaderReveal = withCodeBoundaryForOverrides(Header, {
  nodeId: "Header",
  override: withHeaderReveal,
  scopeId: "Template",
});
const HeaderWithHeaderReveal1fq0l2vWithMappedReactPropsc9x0go = withMappedReactProps(
  HeaderWithHeaderReveal,
  HeaderInfo,
);
const MenuFonts = getFonts(Menu);
const MenuWithMenu = withCodeBoundaryForOverrides(Menu, {
  nodeId: "Menu",
  override: withMenu,
  scopeId: "Template",
});
const MenuWithMenu19dzcfqWithMappedReactProps1xzj0k5 = withMappedReactProps(MenuWithMenu, MenuInfo);

const breakpoints = {
  Phone: "(max-width: 809.98px)",
  Tablet: "(min-width: 810px) and (max-width: 1199.98px)",
  Desktop: "(min-width: 1200px)",
} as const;

/** Classes that hide a layer at a breakpoint (the kit styles them per media query). */
const hiddenClassNames = { Phone: "hidden-phone", Tablet: "hidden-tablet", Desktop: "hidden-desktop" };

const getProps = ({ height, id, width, ...props }: any) => ({
  ...props,
  variant: props.variant ?? "Desktop",
});

interface Props extends React.HTMLAttributes<HTMLDivElement> {
  style?: Record<string, unknown>;
  className?: string;
  layoutId?: string | number;
  variant?: "Desktop" | "Phone" | "Tablet";
  // Change handlers of props an instance binds to its own variables (`onTitleChange`).
  [changeHandler: `on${string}Change`]: ((value: any) => void) | undefined;
}

const Component = React.forwardRef<HTMLDivElement, Props>(function (props, ref) {
  const refBinding = useFallbackRef(ref);

  const defaultLayoutId = React.useId();

  const { style, className, layoutId, variant, children, ...restProps } = getProps(props);

  const [baseVariant] = useHydratedBreakpointVariants(variant, breakpoints, false, hiddenClassNames);

  const componentScopeId = "kPUdbX0EZ";

  useCustomCursors({});

  return (
    <GeneratedComponentContext.Provider
      value={{
        activeVariantId: baseVariant,
        humanReadableVariantMap: { Desktop: "Desktop", Phone: "Phone", Tablet: "Tablet" },
        isLayoutTemplate: true,
        primaryVariantId: "Desktop",
        hiddenClassNames,
      }}
    >
      <LayoutGroup id={layoutId ?? componentScopeId}>
        <HTMLStyle value=":root body { background: var(--token-f5f2ee); }" />
        <motion.div
          {...restProps}
          className={cx(styles.layout, styles.root, className)}
          data-layout-template
          ref={refBinding}
          style={style}
        >
          {children}
          <div className={styles.frame} />
          <ResolveLinks
            links={[
              { href: { hash: ":uPUXyTsOb", webPageId: "ue8K9MbWW" }, implicitPathVariables: undefined },
              { href: { hash: ":uPUXyTsOb", webPageId: "ue8K9MbWW" }, implicitPathVariables: undefined },
              { href: { hash: ":uPUXyTsOb", webPageId: "ue8K9MbWW" }, implicitPathVariables: undefined },
            ]}
          >
            {(resolvedLinks) => (
              <ComponentViewportProvider height={1314} width="100vw" y={1000}>
                <Container className={styles.footerGround} data-name="Footer Ground" name="Footer Ground">
                  <PropertyOverrides
                    breakpoint={baseVariant}
                    overrides={{
                      Phone: { L3bkLOsBY: resolvedLinks[2], variant: matchVariant("Phone") },
                      Tablet: { L3bkLOsBY: resolvedLinks[1], variant: matchVariant("Tablet") },
                    }}
                  >
                    <FooterGround
                      emailLink="mailto:resavations@bambaholdings.co.ke"
                      copyright="© 2026 Zing Gardens. All rights reserved. Managed by Bamba Holdings Limited."
                      instagramLink="https://www.instagram.com/zinggardens"
                      height="100%"
                      firstLink="wa.link/bambaholdings"
                      photo={addImageAlt(
                        {
                          pixelHeight: 1836,
                          pixelWidth: 3629,
                          src: "https://framerusercontent.com/images/ZHQsKQgk7JInUu3Uyy3dG4bKf10.jpg?width=3629&height=1836",
                          srcSet:
                            "https://framerusercontent.com/images/ZHQsKQgk7JInUu3Uyy3dG4bKf10.jpg?scale-down-to=512&width=3629&height=1836 512w,https://framerusercontent.com/images/ZHQsKQgk7JInUu3Uyy3dG4bKf10.jpg?scale-down-to=1024&width=3629&height=1836 1024w,https://framerusercontent.com/images/ZHQsKQgk7JInUu3Uyy3dG4bKf10.jpg?scale-down-to=2048&width=3629&height=1836 2048w,https://framerusercontent.com/images/ZHQsKQgk7JInUu3Uyy3dG4bKf10.jpg?width=3629&height=1836 3629w",
                        },
                        "Manicured garden lawn, tiled path, palm tree, and red flowering shrubs beside at Zing Gardens",
                      )}
                      secondLink="mailto:resavations@bambaholdings.co.ke"
                      tikTokLink="https://www.tiktok.com/@zinggardens"
                      name="Footer Ground"
                      style={{ width: "100%" }}
                      phoneLink="tel:+254185143932"
                      description="Sunlit courtyards and tented lawns in Mombasa, built for gatherings all year."
                      variant={matchVariant("Desktop")}
                      width="100%"
                    />
                  </PropertyOverrides>
                </Container>
              </ComponentViewportProvider>
            )}
          </ResolveLinks>
          <ComponentViewportProvider height={104} width="100vw" y={0}>
            <Container
              className={styles.header}
              data-name="Header"
              layout
              layoutScroll
              name="Header"
              rendersWithMotion
            >
              <PropertyOverrides
                breakpoint={baseVariant}
                overrides={{
                  Phone: { variant: matchVariant("Phone") },
                  Tablet: { variant: matchVariant("Tablet") },
                }}
              >
                <HeaderWithHeaderReveal1fq0l2vWithMappedReactPropsc9x0go
                  height="100%"
                  id="sqBh6qF1p"
                  name="Header"
                  style={{ width: "100%" }}
                  variant={matchVariant("Desktop")}
                  width="100%"
                />
              </PropertyOverrides>
            </Container>
          </ComponentViewportProvider>
          <ComponentViewportProvider>
            <Container
              className={styles.lenis}
              data-name="Lenis"
              isAuthoredByUser
              isModuleExternal
              name="Lenis"
              nodeId="Lenis"
              scopeId="Template"
            >
              <Lenis
                height="100%"
                id="Lenis"
                infinite={false}
                intensity={18}
                name="Lenis"
                orientation="vertical"
                smooth
                width="100%"
              />
            </Container>
          </ComponentViewportProvider>
          <motion.div className={styles.menuHolder} data-name="Menu holder">
            <ComponentViewportProvider height={1} width="100vw" y={-0.5}>
              <Container className={styles.menu} data-name="Menu" name="Menu" rendersWithMotion>
                <PropertyOverrides
                  breakpoint={baseVariant}
                  overrides={{
                    Phone: { variant: matchVariant("Phone") },
                    Tablet: { variant: matchVariant("Tablet") },
                  }}
                >
                  <MenuWithMenu19dzcfqWithMappedReactProps1xzj0k5
                    height="100%"
                    id="CFky3ddTi"
                    name="Menu"
                    emailLink="mailto:resavations@bambaholdings.co.ke"
                    style={{ height: "100%", width: "100%" }}
                    phoneLink="tel:+390804321790"
                    variant={matchVariant("Desktop")}
                    width="100%"
                  />
                </PropertyOverrides>
              </Container>
            </ComponentViewportProvider>
          </motion.div>
        </motion.div>
        <div id="template-overlay" />
      </LayoutGroup>
    </GeneratedComponentContext.Provider>
  );
});

const Template = withFonts(Component) as typeof Component;
export default asLayoutTemplate(Template);

Template.displayName = "Template";

Template.defaultProps = { height: 1000, width: 1200 };

addFonts(Template, [...FooterGroundFonts, ...MenuFonts], { supportsExplicitInterCodegen: true });

Template.loader = {
  load: (props, context) => {
    return runTasksWithYield(
      [
        () => forwardLoader(FooterGround, {}, context),
        () => forwardLoader(Header, {}, context),
        () => forwardLoader(Menu, {}, context),
      ],
      context,
    );
  },
};
