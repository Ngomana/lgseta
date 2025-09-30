interface SiteHeaderProps {
  //pass className props for auto complete
  className?: React.HTMLAttributes<HTMLDivElement>["className"];
  title: string;
  children?: React.ReactNode;
  rightContent?: React.ReactNode;
}

export function SiteHeader(props: SiteHeaderProps) {
  return (
    <header className="group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 flex h-12 shrink-0 items-center gap-2 border-b transition-[width,height] ease-linear">
      <div className="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6">
        <h1 className="text-base font-medium">{props.title}</h1>
        <div className={props.className}>{props.children}</div>
        <div className="flex items-center gap-2 flex-1 justify-end">
          {props.rightContent}
        </div>
      </div>
    </header>
  );
}
