export function FlowPicture() {
  return (
    <div className="stage blue" role="img" aria-label="Oakframe Flow showing a workflow for new customers">
      <div className="app">
        <strong>New customer workflow</strong>
        <ul className="flow">
          <li>
            New sign-up<span>Trigger</span>
          </li>
          <li>
            Create customer in CRM<span>Action</span>
          </li>
          <li>
            Send welcome email<span>Action</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
